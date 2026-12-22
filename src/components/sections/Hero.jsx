import React, { Suspense, lazy } from 'react';
import {
  ArrowUpRight,
  Compass,
  FileText,
  Mail,
  Move3d,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { heroData } from '../../data/hero.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';
import TiltCard from '../ui/TiltCard.jsx';

const DitherShaderCanvas = lazy(() => import('../three/DitherShaderCanvas.jsx'));
const ObsidianSculpture = lazy(() => import('../three/ObsidianSculpture.jsx'));

const SOCIAL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

export default function Hero({ shaderPaused }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      {/* Interactive WebGL Bayer-Dither & Grain Shader Canvas */}
      <Suspense fallback={<div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#090807]" />}>
        <DitherShaderCanvas paused={shaderPaused} intensity={1.0} />
      </Suspense>

      {/* Editorial Legibility Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090807]/45 via-[#090807]/25 to-[#090807]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/85 via-[#090807]/40 to-transparent"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#f5f0eb]/12 bg-[#14110f]/80 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                {heroData.availability.active && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-sans text-xs font-medium text-[#f5f0eb]">
                {heroData.availability.status}
              </span>
              <span className="text-[#6f655d]">•</span>
              <span className="font-mono text-[11px] text-[#e59a42]">
                {heroData.availability.tag}
              </span>
            </div>

            {/* Section Eyebrow + Identity */}
            <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#a89f96] uppercase">
              <span className="text-[#e59a42]">{heroData.eyebrow}</span>
              <span className="h-px w-8 bg-[#e59a42]/40" />
              <span>{heroData.name}</span>
            </div>

            {/* Display Editorial Headline */}
            <h1 className="font-serif text-[3.25rem] leading-[0.98] tracking-[-0.025em] text-[#f5f0eb] sm:text-[4.5rem] xl:text-[5.35rem]">
              {heroData.headline.prefix}{' '}
              <span className="copper-gradient-text italic font-normal pr-1">
                {heroData.headline.italicAccent}
              </span>
              <br />
              {heroData.headline.suffix}
            </h1>

            {/* Monospace Role Descriptor */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#e59a42]/20 bg-[#14110f]/75 px-3 py-1.5 font-mono text-xs text-[#f3d19c]">
              <Terminal className="h-3.5 w-3.5 text-[#e59a42]" />
              <span>{heroData.role}</span>
            </div>

            {/* Bio Summary */}
            <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#a89f96] sm:text-lg">
              {heroData.bio}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={heroData.ctas.primary.href}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#e59a42] px-5 py-3 font-sans text-sm font-semibold text-[#090807] shadow-[0_12px_32px_-8px_rgba(229,154,66,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#f3d19c]"
              >
                <span>{heroData.ctas.primary.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={heroData.ctas.secondary.href}
                className="inline-flex items-center gap-2 rounded-xl border border-[#f5f0eb]/15 bg-[#14110f]/75 px-5 py-3 font-sans text-sm font-medium text-[#f5f0eb] backdrop-blur-md transition-colors hover:border-[#e59a42]/50 hover:text-[#f3d19c]"
              >
                <span>{heroData.ctas.secondary.label}</span>
              </a>

              <a
                href={heroData.ctas.resume.href}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs tracking-wider text-[#a89f96] uppercase transition-colors hover:text-[#f3d19c]"
              >
                <FileText className="h-3.5 w-3.5 text-[#e59a42]" />
                <span>{heroData.ctas.resume.label}</span>
              </a>
            </div>

            {/* Direct Links Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#f5f0eb]/10 pt-6">
              {heroData.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || ArrowUpRight;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noreferrer'}
                    className="group inline-flex items-center gap-2 font-mono text-xs text-[#a89f96] transition-colors hover:text-[#f3d19c]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#c26a3d] transition-colors group-hover:text-[#e59a42]" />
                    <span className="text-[#f5f0eb]">{social.label}</span>
                    <span className="hidden text-[#6f655d] sm:inline">{social.handle}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive 3D Sculpture + Dossier Card */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* 3D WebGL Sculpture Viewport */}
            <div className="obsidian-glass relative h-64 overflow-hidden rounded-3xl sm:h-72">
              {/* Architectural Corner Reticles */}
              <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#e59a42]/50" />
              <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#e59a42]/50" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#e59a42]/50" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#e59a42]/50" />

              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-mono text-[11px] text-[#6f655d]">
                    INITIALIZING 3D VIEWPORT...
                  </div>
                }
              >
                <ObsidianSculpture paused={shaderPaused} />
              </Suspense>

              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-[#f5f0eb]/10 bg-[#090807]/75 px-3 py-1 font-mono text-[10px] tracking-widest text-[#a89f96] uppercase backdrop-blur-md">
                <Move3d className="h-3 w-3 text-[#e59a42]" />
                <span>Interactive 3D // Drag to Orbit</span>
              </div>

              <div className="pointer-events-none absolute right-4 bottom-4 font-mono text-[10px] tracking-widest text-[#6f655d] uppercase">
                THREE.JS // FRESNEL CORE
              </div>
            </div>

            {/* 3D Specular Tilt Dossier Card */}
            <TiltCard className="obsidian-glass rounded-3xl p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#f5f0eb]/10 pb-3.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[#e59a42] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {heroData.focalCard.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#a89f96]">
                  <Compass className="h-3 w-3 text-[#c26a3d]" />
                  {heroData.focalCard.coordinates}
                </span>
              </div>

              {/* Focus Areas */}
              <div className="mt-4 space-y-2">
                {heroData.focalCard.focusAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-[#f5f0eb]/6 bg-[#090807]/55 px-3.5 py-2 font-mono text-xs text-[#f5f0eb]"
                  >
                    <span>{area}</span>
                    <span className="text-[10px] text-[#6f655d]">0{idx + 1}</span>
                  </div>
                ))}
              </div>

              {/* Quick Highlight Metrics Slots */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 pt-2">
                {heroData.focalCard.highlights.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#e59a42]/15 bg-[#12100e]/85 p-3 text-center"
                  >
                    <div className="font-serif text-2xl leading-none text-[#f3d19c]">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] leading-tight text-[#a89f96]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry & Section Roadmap Strip */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f5f0eb]/10 pt-5 font-mono text-[11px] text-[#6f655d]">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e59a42]" />
            <span>SECTION 01 ACTIVE — BUILDING SECTION BY SECTION</span>
          </div>
          <div>BAYER 4×4 DITHER • ANALOG GRAIN • OBSIDIAN &amp; COPPER</div>
        </div>
      </div>
    </section>
  );
}
