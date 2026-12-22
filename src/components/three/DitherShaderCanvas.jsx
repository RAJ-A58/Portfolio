import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uIntensity;

  varying vec2 vUv;

  // Classic 2D hash & value noise for smooth organic topographic waves
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  // 4x4 Ordered Bayer Dither Matrix normalized [0..1)
  float bayer4x4(vec2 fragCoord) {
    int x = int(mod(fragCoord.x, 4.0));
    int y = int(mod(fragCoord.y, 4.0));
    int index = y * 4 + x;

    float m = 0.0;
    if (index == 0) m = 0.0;
    else if (index == 1) m = 8.0;
    else if (index == 2) m = 2.0;
    else if (index == 3) m = 10.0;
    else if (index == 4) m = 12.0;
    else if (index == 5) m = 4.0;
    else if (index == 6) m = 14.0;
    else if (index == 7) m = 6.0;
    else if (index == 8) m = 3.0;
    else if (index == 9) m = 11.0;
    else if (index == 10) m = 1.0;
    else if (index == 11) m = 9.0;
    else if (index == 12) m = 15.0;
    else if (index == 13) m = 7.0;
    else if (index == 14) m = 13.0;
    else m = 5.0;

    return (m + 0.5) / 16.0;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Interactive cursor ripple & warm spotlight distortion
    vec2 mousePos = (uMouse - 0.5) * vec2(aspect, 1.0);
    float dist = length(p - mousePos);
    float influence = exp(-dist * 3.2) * uMouseActive;

    vec2 flow = p * 2.1;
    flow += vec2(sin(uTime * 0.14), cos(uTime * 0.11)) * 0.45;
    flow -= normalize(p - mousePos + 0.0001) * influence * 0.24;

    float n1 = fbm(flow);
    float n2 = fbm(flow * 1.45 - vec2(uTime * 0.08, -uTime * 0.06) + n1 * 0.8);
    float field = mix(n1, n2, 0.55);

    // Sculpted diagonal light sweep + cursor ember glow
    float ridge = smoothstep(0.32, 0.84, field + influence * 0.28);
    float vignette = smoothstep(1.35, 0.2, length(p));
    float luma = ridge * vignette * uIntensity;

    // Quantize luminance through scaled 4x4 Bayer dither for tactile print feel
    vec2 ditherCoord = floor(gl_FragCoord.xy / 2.2);
    float threshold = bayer4x4(ditherCoord);
    float levels = 5.0;
    float quantized = floor(luma * levels + threshold) / levels;
    float tone = clamp(mix(luma * 0.55, quantized, 0.72), 0.0, 1.0);

    // Obsidian -> Deep Espresso -> Burnished Copper -> Champagne Amber
    vec3 colObsidian = vec3(0.035, 0.031, 0.028);
    vec3 colUmber    = vec3(0.110, 0.070, 0.048);
    vec3 colCopper   = vec3(0.680, 0.340, 0.160);
    vec3 colAmber    = vec3(0.920, 0.620, 0.260);

    vec3 color = colObsidian;
    color = mix(color, colUmber, smoothstep(0.05, 0.38, tone));
    color = mix(color, colCopper, smoothstep(0.35, 0.74, tone) * 0.52);
    color = mix(color, colAmber, smoothstep(0.72, 1.0, tone) * 0.32);

    // Subtle analog film grain
    float grain = (hash21(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.032;
    color += grain;

    gl_FragColor = vec4(max(color, 0.0), 1.0);
  }
`;

export default function DitherShaderCanvas({ paused = false, intensity = 1.0 }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseActive: { value: 0 },
      uIntensity: { value: intensityRef.current },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const updateSize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    };
    updateSize();

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    let targetActive = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = (e.clientX - rect.left) / rect.width;
      targetMouse.y = 1.0 - (e.clientY - rect.top) / rect.height;
      targetActive = 1;
    };

    const onPointerLeave = () => {
      targetActive = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let animId = 0;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !prefersReducedMotion) {
        uniforms.uTime.value += dt;
      }

      uniforms.uMouse.value.lerp(targetMouse, 0.08);
      uniforms.uMouseActive.value += (targetActive - uniforms.uMouseActive.value) * 0.06;
      uniforms.uIntensity.value += (intensityRef.current - uniforms.uIntensity.value) * 0.08;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full bg-[#090807]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 68% 34%, rgba(194, 106, 61, 0.16), transparent 52%), radial-gradient(circle at 22% 72%, rgba(229, 154, 66, 0.08), transparent 48%)',
      }}
    />
  );
}
