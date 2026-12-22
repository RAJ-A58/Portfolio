import React, { useState } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Hero from './components/sections/Hero.jsx';

export default function App() {
  const [shaderPaused, setShaderPaused] = useState(false);

  return (
    <div className="tactile-grain min-h-screen bg-[#090807] text-[#f5f0eb]">
      <Navbar
        shaderPaused={shaderPaused}
        onToggleShader={() => setShaderPaused((prev) => !prev)}
      />
      <main>
        <Hero shaderPaused={shaderPaused} />
      </main>
    </div>
  );
}
