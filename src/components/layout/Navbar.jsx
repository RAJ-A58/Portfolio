import React, { useState } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';
import { siteConfig } from '../../data/site.js';

export default function Navbar({ shaderPaused, onToggleShader }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="obsidian-glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6"
      >
        {/* Brand Identity */}
        <a
          href="#hero"
          className="group flex items-center gap-3 text-[#f5f0eb] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e59a42]/35 bg-[#e59a42]/10 font-mono text-xs font-semibold tracking-wider text-[#f3d19c] transition-colors group-hover:border-[#e59a42]/70 group-hover:bg-[#e59a42]/20">
            {siteConfig.brand.mark}
          </span>
          <div className="hidden sm:block">
            <div className="font-serif text-lg leading-none tracking-tight text-[#f5f0eb]">
              {siteConfig.brand.name}
            </div>
            <div className="mt-0.5 font-mono text-[10px] tracking-widest text-[#a89f96]">
              {siteConfig.brand.handle}
            </div>
          </div>
        </a>

        {/* Desktop Section Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((item) =>
            item.ready ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-1.5 rounded-lg border border-[#e59a42]/30 bg-[#e59a42]/10 px-3 py-1.5 font-mono text-xs text-[#f3d19c] transition-colors hover:border-[#e59a42]/60"
              >
                <span className="text-[#e59a42]">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ) : (
              <span
                key={item.id}
                title="Planned next section"
                className="flex cursor-default items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-[#6f655d]"
              >
                <span>{item.index}</span>
                <span>{item.label}</span>
              </span>
            )
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleShader}
            aria-pressed={shaderPaused}
            title={shaderPaused ? 'Resume WebGL shader motion' : 'Pause WebGL shader motion'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#f5f0eb]/10 bg-[#14110f]/80 px-3 py-1.5 font-mono text-[11px] tracking-wide text-[#a89f96] transition-colors hover:border-[#e59a42]/45 hover:text-[#f3d19c]"
          >
            {shaderPaused ? <Play className="h-3 w-3 text-[#e59a42]" /> : <Pause className="h-3 w-3 text-[#e59a42]" />}
            <span className="hidden sm:inline">{shaderPaused ? 'SHADER: PAUSED' : 'SHADER: LIVE'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#f5f0eb]/10 text-[#f5f0eb] transition-colors hover:border-[#e59a42]/45 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="obsidian-glass mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {siteConfig.navLinks.map((item) =>
              item.ready ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#e59a42]/30 bg-[#e59a42]/10 px-3 py-2 font-mono text-xs text-[#f3d19c]"
                >
                  <span>{item.label}</span>
                  <span className="text-[#e59a42]">{item.index}</span>
                </a>
              ) : (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-[#f5f0eb]/5 px-3 py-2 font-mono text-xs text-[#6f655d]"
                >
                  <span>{item.label}</span>
                  <span>{item.index}</span>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
