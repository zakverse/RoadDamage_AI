import React from 'react';
import { Scan, Sparkles, MapPin, ShieldCheck, Compass } from 'lucide-react';

/**
 * Ambient claymorphism & road-vision background layer.
 * Uses pointer-events-none so it never interferes with interactive elements.
 */
export default function BackgroundDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* 1. Soft Ambient Pastel Glow Blobs */}
      <div className="absolute -top-32 -left-28 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="absolute top-[6%] -right-28 w-[300px] h-[300px] sm:w-[480px] sm:h-[480px] rounded-full bg-sky-200/40 blur-3xl" />
      <div className="absolute top-[28%] -left-32 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-amber-200/35 blur-3xl" />
      <div className="absolute top-[46%] -right-28 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-rose-200/30 blur-3xl" />
      <div className="absolute top-[68%] -left-28 w-[300px] h-[300px] sm:w-[460px] sm:h-[460px] rounded-full bg-purple-200/30 blur-3xl" />
      <div className="absolute bottom-[4%] right-[-8%] w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] rounded-full bg-emerald-200/35 blur-3xl" />

      {/* 2. Subtle Winding Road-Lane SVG Ribbon */}
      <svg
        className="absolute inset-0 w-full h-full opacity-55"
        viewBox="0 0 1440 3600"
        fill="none"
        preserveAspectRatio="none"
      >
        {/* Outer soft road shoulder */}
        <path
          d="M -60 240 C 320 420, 1120 180, 1500 440"
          stroke="#E4DEC9"
          strokeWidth="44"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <path
          d="M -60 240 C 320 420, 1120 180, 1500 440"
          stroke="#F8F6F0"
          strokeWidth="4"
          strokeDasharray="16 18"
          strokeLinecap="round"
        />

        {/* Mid-page winding lane */}
        <path
          d="M 1500 1320 C 1060 1160, 420 1560, -60 1360"
          stroke="#E4DEC9"
          strokeWidth="48"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
        <path
          d="M 1500 1320 C 1060 1160, 420 1560, -60 1360"
          stroke="#F8F6F0"
          strokeWidth="4"
          strokeDasharray="16 18"
          strokeLinecap="round"
        />

        {/* Lower-page winding lane */}
        <path
          d="M -60 2580 C 380 2380, 1040 2780, 1500 2520"
          stroke="#E4DEC9"
          strokeWidth="46"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
        <path
          d="M -60 2580 C 380 2380, 1040 2780, 1500 2520"
          stroke="#F8F6F0"
          strokeWidth="4"
          strokeDasharray="16 18"
          strokeLinecap="round"
        />
      </svg>

      {/* 3. Tactile 3D Clay Shapes & Vision AI Reticles (Outer Margins) */}

      {/* Top Left: Soft clay donut ring */}
      <div className="hidden md:block absolute top-28 left-6 xl:left-12 w-14 h-14 rounded-full border-[10px] border-emerald-200/80 bg-white/40 shadow-clay-sm animate-float-slow-lg opacity-80" />

      {/* Top Right: Soft AI scan bracket ornament */}
      <div className="hidden lg:flex absolute top-44 right-8 xl:right-14 w-16 h-16 rounded-2xl bg-white/75 border-2 border-sky-200 shadow-clay-sm items-center justify-center text-sky-500/80 animate-float-reverse-lg rotate-6">
        <Scan size={26} className="stroke-[2.2]" />
      </div>

      {/* Hero / QuickStats Margin: Clay pill badge */}
      <div className="hidden xl:flex absolute top-[540px] left-10 w-12 h-12 rounded-2xl bg-amber-100/85 border-2 border-amber-300/80 shadow-clay-sm items-center justify-center text-amber-600/80 animate-float-drift -rotate-12">
        <Sparkles size={20} />
      </div>

      {/* Detection Workspace Left Margin: Bounding-box corner frame */}
      <div className="hidden xl:block absolute top-[960px] left-8 w-20 h-20 opacity-65 animate-float-slow-lg">
        <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-brand-green/60 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-brand-green/60 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-brand-green/60 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-brand-green/60 rounded-br-lg" />
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-brand-green/40 animate-ping" />
        </div>
      </div>

      {/* Detection Workspace Right Margin: Soft rose clay circle + pin */}
      <div className="hidden xl:flex absolute top-[1120px] right-10 w-14 h-14 rounded-3xl bg-rose-100/85 border-2 border-rose-200 shadow-clay-sm items-center justify-center text-rose-500/80 animate-float-reverse-lg rotate-12">
        <MapPin size={22} className="stroke-[2.2]" />
      </div>

      {/* How It Works Left Margin: Pastel clay pebble */}
      <div className="hidden lg:block absolute top-[1680px] left-6 xl:left-14 w-10 h-10 rounded-full bg-sky-200/75 border-2 border-white shadow-clay-sm animate-float-drift" />

      {/* Damage Types Right Margin: Clay donut */}
      <div className="hidden lg:block absolute top-[2120px] right-6 xl:right-14 w-16 h-16 rounded-full border-[11px] border-amber-200/80 bg-white/40 shadow-clay-sm animate-float-slow-lg opacity-80" />

      {/* Damage Types Left Margin: Soft purple clay card */}
      <div className="hidden xl:flex absolute top-[2360px] left-10 w-14 h-14 rounded-2xl bg-purple-100/85 border-2 border-purple-200 shadow-clay-sm items-center justify-center text-purple-500/80 animate-float-reverse-lg -rotate-6">
        <Compass size={22} className="stroke-[2.2]" />
      </div>

      {/* Model Info Right Margin: Bounding box reticle */}
      <div className="hidden xl:block absolute top-[2780px] right-10 w-20 h-20 opacity-60 animate-float-drift">
        <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-amber-400/75 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-amber-400/75 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-amber-400/75 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-amber-400/75 rounded-br-lg" />
      </div>

      {/* Bottom Left near Final CTA: Clay shield badge */}
      <div className="hidden lg:flex absolute bottom-52 left-8 xl:left-16 w-14 h-14 rounded-2xl bg-emerald-100/85 border-2 border-emerald-200 shadow-clay-sm items-center justify-center text-emerald-600/80 animate-float-slow-lg -rotate-12">
        <ShieldCheck size={24} className="stroke-[2.2]" />
      </div>

      {/* Mobile & Tablet subtle floating clay dots so smaller screens stay lively too */}
      <div className="md:hidden absolute top-24 right-4 w-8 h-8 rounded-full border-[6px] border-emerald-200/70 bg-white/40 animate-float-slow-lg" />
      <div className="md:hidden absolute top-[42%] left-3 w-6 h-6 rounded-full bg-amber-200/60 border border-white/80 animate-float-reverse-lg" />
      <div className="md:hidden absolute bottom-44 right-4 w-7 h-7 rounded-xl bg-sky-100/80 border border-sky-200 rotate-12 animate-float-drift" />
    </div>
  );
}
