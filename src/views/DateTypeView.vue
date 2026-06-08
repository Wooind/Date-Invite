<script setup>
import { ref, onMounted } from 'vue'
import { dateStore } from '../store/useDate.js'

const emit = defineEmits(['next'])
const selected = ref(null)
const mounted  = ref(false)

// Updated color configurations optimized for an elegant cream/white light mode interface
const dateTypes = [
  { id: 'coffee',    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,   label: 'Coffee Date',       desc: 'tag 39 coffee AHAAHAHA',         color: '#a34e36', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(163,78,54,0.12)' },
  { id: 'food',      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,      label: 'Food Trip',         desc: 'kain kain lang',                 color: '#b91c1c', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(185,28,28,0.12)' },
  { id: 'movie',     icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,     label: 'Movie Date',        desc: 'Me bahala sa ticket',            color: '#3730a3', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(67,56,202,0.12)' },
  { id: 'gaming',    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>`,    label: 'Gaming Date',       desc: 'Roblox together? HAHAH',         color: '#047857', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(4,120,87,0.12)' },
  { id: 'creative',  icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,  label: 'Creative Date',     desc: 'Make something together',        color: '#be185d', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(190,24,93,0.12)' },
  { id: 'cycling',   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,   label: 'Cycling Together',  desc: 'Chill rides lang',               color: '#0369a1', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(3,105,161,0.12)' },
  { id: 'hiking',    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l4-8 4 4 3-6 4 10"/><path d="M3 17h18"/></svg>`,    label: 'Hiking Together',   desc: 'Starbuks?',                      color: '#15803d', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(21,128,61,0.12)' },
  { id: 'latenight', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`, label: 'Late Night Walk',   desc: 'Simple late night walk together', color: '#6d28d9', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(109,40,217,0.12)' },
  { id: 'study',     icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,     label: 'Study Date',        desc: 'cafe or at our house',          color: '#b45309', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(180,83,9,0.12)' },
  { id: 'surprise',  icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,  label: 'Surprise Me',       desc: '(random date ideas by your bf)', color: '#a21caf', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(162,28,175,0.12)' },
  { id: 'justmeet',  icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,  label: 'Just Wanna See You', desc: 'No plans just us',              color: '#e11d48', bg: '#ffffff', border: 'rgba(0,0,0,0.06)', glow: 'rgba(225,29,72,0.12)' },
]

function pick(id) {
  selected.value = id
  dateStore.selectedType = id
}

onMounted(() => setTimeout(() => { mounted.value = true }, 60))
</script>

<template>
  <div class="picker-root" :class="{ 'picker-root--in': mounted }">

    <div class="bg" aria-hidden="true">
      <div class="bg-orb o1"/><div class="bg-orb o2"/><div class="bg-orb o3"/>
      <div class="bg-lines"/>
    </div>

    <div class="picker-body">

      <header class="picker-header">
        <p class="eyebrow">— choose your vibe —</p>
        <h1 class="picker-title">
          <span class="title-top">What kind of</span>
          <span class="title-main">date?</span>
        </h1>
        <p class="picker-sub">Pick whatever sounds fun to you</p>
      </header>

      <div class="type-grid">
        <button
          v-for="(dt, i) in dateTypes"
          :key="dt.id"
          class="type-card"
          :class="{
            'type-card--active': selected === dt.id,
            'type-card--dim':    selected && selected !== dt.id
          }"
          :style="{
            '--accent': dt.color,
            '--bg':     dt.bg,
            '--border': dt.border,
            '--glow':   dt.glow,
            '--i':      i
          }"
          @click="pick(dt.id)"
        >
          <div class="tc-bg-glow"/>
          <div class="tc-top">
            <div class="tc-icon" v-html="dt.icon"/>
            <div v-if="selected === dt.id" class="tc-check">
              <svg viewBox="0 0 12 12" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 6 5 9 10 3" stroke="#ffffff"/></svg>
            </div>
          </div>
          <p class="tc-label">{{ dt.label }}</p>
          <p class="tc-desc">{{ dt.desc }}</p>
          <div v-if="selected === dt.id" class="tc-pulse"/>
        </button>
      </div>

      <div class="picker-cta">
        <Transition name="fade">
          <p v-if="!selected" class="cta-hint">↑ pick one to continue</p>
        </Transition>
        <button
          class="cta-btn"
          :class="{ 'cta-btn--ready': selected }"
          :disabled="!selected"
          @click="emit('next')"
        >
          <span class="cta-txt">Perfect choice</span>
          <span class="cta-arrow">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>
          </span>
        </button>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Swapped to premium fonts: 'Playfair Display' for editorial serifs, 'DM Sans' for clean interface layout */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font: inherit; border: none; cursor: pointer; outline: none; }

/* ── ROOT BACKGROUND (Cream Theme) ── */
.picker-root {
  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow-x: hidden;
  background: #fdfaf6;
  font-family: 'DM Sans', sans-serif;
  opacity: 0;
  transition: opacity .7s ease;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}
.picker-root--in { opacity: 1; }

/* ── AMBIENT LIGHT LAYER ── */
.bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }

.bg-orb {
  position: absolute; border-radius: 50%;
  filter: blur(120px);
  animation: orbDrift 26s ease-in-out infinite alternate;
  will-change: transform;
}
.o1 {
  width: min(600px, 120vw); height: min(500px, 100vw);
  background: radial-gradient(ellipse, rgba(245, 182, 193, 0.35), transparent 70%);
  top: -10%; left: -15%; animation-duration: 32s;
}
.o2 {
  width: min(500px, 100vw); height: min(500px, 100vw);
  background: radial-gradient(ellipse, rgba(253, 225, 180, 0.4), transparent 70%);
  bottom: 0; right: -10%; animation-duration: 22s; animation-delay: -9s;
}
.o3 {
  width: min(300px, 70vw); height: min(300px, 70vw);
  background: radial-gradient(ellipse, rgba(214, 201, 240, 0.25), transparent 70%);
  top: 40%; left: 40%; animation-duration: 18s; animation-delay: -15s;
}
@keyframes orbDrift {
  from { transform: translate(0,0); }
  to   { transform: translate(24px,32px); }
}

.bg-lines {
  position: absolute; inset: 0; opacity: .025;
  background-image:
    linear-gradient(rgba(43, 36, 33, 1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(43, 36, 33, 1) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%);
}

/* ── CONTAINER BODY ── */
.picker-body {
  position: relative; z-index: 2;
  max-width: 860px; margin: 0 auto;
  padding: clamp(48px,7vw,88px) clamp(16px,4vw,36px) clamp(64px,9vw,104px);
  display: flex; flex-direction: column; align-items: center;
  gap: clamp(32px,5vw,60px);
}

/* ── HEADER TYPOGRAPHY ── */
.picker-header {
  text-align: center; width: 100%;
  animation: rUp .9s cubic-bezier(.16,1,.3,1) both;
}

.eyebrow {
  font-size: .68rem; font-weight: 600;
  letter-spacing: .24em; text-transform: uppercase;
  color: #a39284;
  margin-bottom: 16px; word-break: keep-all;
}

.picker-title {
  display: flex; flex-direction: column; align-items: center;
  margin-bottom: 16px;
}

.title-top {
  font-family: 'Playfair Display', serif;
  font-weight: 400; font-style: italic;
  font-size: clamp(1.35rem, 4.8vw, 2.6rem);
  color: #706256;
  letter-spacing: .02em; line-height: 1.25;
  animation: rUp .9s .06s cubic-bezier(.16,1,.3,1) both;
}

.title-main {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: clamp(4.2rem, 18vw, 9.5rem);
  line-height: .9; letter-spacing: -.02em;
  color: #211915; position: relative;
  animation: rUp .9s .12s cubic-bezier(.16,1,.3,1) both;
  max-width: 100%;
}
.title-main::after {
  content: '';
  position: absolute; bottom: 3px; left: 50%;
  transform: translateX(-50%);
  width: 60%; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(33,25,21,0.12), transparent);
}

.picker-sub {
  font-size: clamp(.8rem, 2.4vw, .95rem); font-weight: 400;
  color: #8c7d70; letter-spacing: .03em;
  animation: rUp .9s .18s cubic-bezier(.16,1,.3,1) both;
}

/* ── LAYOUT GRID ── */
.type-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  animation: rUp .9s .2s cubic-bezier(.16,1,.3,1) both;
}

/* ── CRISP WHITE FLOATING CARDS ── */
.type-card {
  position: relative; overflow: hidden;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px 16px 16px;
  text-align: left; cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  min-width: 0;
  animation: cardIn .5s calc(var(--i) * 0.04s) cubic-bezier(.16,1,.3,1) both;
  box-shadow: 0 4px 12px rgba(163, 145, 130, 0.04);
  transition:
    transform     .3s cubic-bezier(.34,1.46,.64,1),
    background    .22s ease,
    border-color  .22s ease,
    box-shadow    .22s ease,
    opacity       .22s ease;
}
@keyframes cardIn {
  from { opacity: 0; transform: translateY(14px) scale(.98); }
  to   { opacity: 1; transform: none; }
}

@media (hover: hover) and (pointer: fine) {
  .type-card:hover {
    transform: translateY(-4px);
    /* Soft colored tint layout adaptation on hover */
    background: color-mix(in srgb, var(--accent) 7%, #ffffff);
    border-color: var(--accent);
    box-shadow: 0 12px 28px rgba(163,145,130,0.08), 0 4px 16px var(--glow);
  }
  .type-card:hover .tc-bg-glow { opacity: 0.8; }
  .type-card:hover .tc-icon    { transform: scale(1.1); }
}

.type-card:active { transform: scale(.98); }

/* Fully selected state style adaptations */
.type-card--active {
  background: color-mix(in srgb, var(--accent) 10%, #ffffff) !important;
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 1.5px var(--accent), 0 8px 24px var(--glow) !important;
  transform: none !important;
}
@media (hover: hover) and (pointer: fine) {
  .type-card--active { transform: translateY(-3px) !important; }
}

/* Clear visual hierarchy separation for unselected sibling items */
.type-card--dim { opacity: .45; }

/* Ambient card inner color accent */
.tc-bg-glow {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: radial-gradient(ellipse 80% 60% at 10% 0%, var(--glow), transparent 75%);
  opacity: 0;
  transition: opacity .28s ease;
}
.type-card--active .tc-bg-glow { opacity: 1; }

.tc-top {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 14px;
}

.tc-icon {
  width: 24px; height: 24px;
  color: var(--accent); flex-shrink: 0;
  transition: transform .3s cubic-bezier(.34,1.56,.64,1);
  filter: saturate(1.1);
}
.tc-icon :deep(svg) { width: 100%; height: 100%; display: block; }

.tc-check {
  width: 18px; height: 18px; border-radius: 50%;
  background: var(--accent);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  animation: popIn .3s cubic-bezier(.34,1.56,.64,1) both;
}
.tc-check svg { width: 11px; height: 11px; display: block; }
.tc-check polyline { stroke: #ffffff !important; } /* Force contrast on light mode icons */

@keyframes popIn {
  from { opacity: 0; transform: scale(.3); }
  to   { opacity: 1; transform: scale(1); }
}

/* High contrast readable title labels */
.tc-label {
  font-size: .9rem; font-weight: 600;
  color: #2b2421;
  line-height: 1.3; margin-bottom: 6px;
  letter-spacing: .01em;
  position: relative; z-index: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* Beautiful soft neutral text description that adopts full accent tint when selected */
.tc-desc {
  font-size: .76rem; font-weight: 400;
  color: #756a63;
  line-height: 1.4; letter-spacing: .01em;
  position: relative; z-index: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: color .22s ease, opacity .22s ease;
}

.type-card--active .tc-label { color: #1a1412; }
.type-card--active .tc-desc  { color: var(--accent); opacity: 1; font-weight: 500; }

/* Delicate pulse feedback ring */
.tc-pulse {
  position: absolute; inset: -1px; border-radius: 16px;
  border: 1px solid var(--accent);
  animation: pulseRing 2.2s ease infinite;
  pointer-events: none;
}
@keyframes pulseRing {
  0%   { opacity: .6; transform: scale(1); }
  70%  { opacity: 0;  transform: scale(1.03); }
  100% { opacity: 0;  transform: scale(1.03); }
}

/* ── CALL TO ACTION AREA ── */
.picker-cta {
  display: flex; flex-direction: column; align-items: center; gap: 16px;
  width: 100%;
  animation: rUp .9s .3s cubic-bezier(.16,1,.3,1) both;
}

.cta-hint {
  font-size: .7rem; font-weight: 500;
  letter-spacing: .14em; text-transform: uppercase;
  color: #a3958c;
}

.fade-enter-active, .fade-leave-active { transition: opacity .3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Premium layout luxury dark finish button */
.cta-btn {
  display: flex; align-items: center;
  border-radius: 100px; padding: 0; overflow: hidden;
  background: rgba(33, 25, 21, 0.04);
  border: 1px solid rgba(33, 25, 21, 0.08);
  opacity: .5; cursor: not-allowed;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform    .32s cubic-bezier(.34,1.46,.64,1),
    box-shadow   .26s ease,
    opacity      .26s ease,
    background   .26s ease,
    border-color .26s ease;
}
.cta-btn--ready {
  opacity: 1; cursor: pointer;
  background: #211915; border-color: #211915;
  box-shadow: 0 6px 20px rgba(33, 25, 21, 0.12);
}
@media (hover: hover) and (pointer: fine) {
  .cta-btn--ready:hover {
    transform: translateY(-3px) scale(1.02);
    background: #332721; border-color: #332721;
    box-shadow: 0 12px 32px rgba(33, 25, 21, 0.22);
  }
  .cta-btn--ready:hover .cta-arrow { transform: translateX(3px); }
}
.cta-btn--ready:active { transform: scale(.98); }
.cta-btn:disabled { pointer-events: none; }

.cta-txt {
  font-size: .9rem; font-weight: 600;
  letter-spacing: .04em;
  color: #7c7066;
  padding: 15px 22px 15px 28px;
  white-space: nowrap;
  position: relative; z-index: 1;
  transition: color .26s ease;
}
.cta-btn--ready .cta-txt { color: #fdfaf6; }

.cta-arrow {
  display: flex; align-items: center; justify-content: center;
  width: 42px; height: 42px;
  margin: 4px 4px 4px 0;
  border-radius: 100px;
  background: rgba(33, 25, 21, 0.04);
  color: #7c7066; flex-shrink: 0;
  transition: background .26s ease, color .26s ease, transform .32s cubic-bezier(.34,1.56,.64,1);
}
.cta-arrow svg { width: 16px; height: 16px; }
.cta-btn--ready .cta-arrow { background: rgba(255, 255, 255, 0.12); color: #fdfaf6; }

/* ── ENHANCED BREAKPOINTS & RESPONSIVENESS ── */
@keyframes rUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: none; }
}

@media (max-width: 374px) {
  .picker-body  { padding-left: 12px; padding-right: 12px; gap: 24px; }
  .type-grid    { gap: 8px; }
  .type-card    { padding: 14px 12px 12px; border-radius: 14px; }
  .tc-icon      { width: 20px; height: 20px; }
  .tc-label     { font-size: .82rem; }
  .tc-desc      { font-size: .7rem; }
  .title-main   { font-size: clamp(3.4rem, 20vw, 4.2rem); }
  .title-top    { font-size: clamp(1.1rem, 4.8vw, 1.5rem); }
}

@media (min-width: 375px) and (max-width: 580px) {
  .picker-body  { padding-left: 16px; padding-right: 16px; gap: 28px; }
  .type-grid    { gap: 10px; }
  .type-card    { padding: 16px 14px 14px; border-radius: 15px; }
  .title-main   { font-size: clamp(3.8rem, 18vw, 5rem); }
  .title-top    { font-size: clamp(1.2rem, 4.2vw, 1.7rem); }
}

@media (min-width: 580px) and (max-width: 820px) {
  .type-grid    { grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .title-main   { font-size: clamp(5rem, 13vw, 7rem); }
}

@media (min-width: 820px) {
  .type-grid  { grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .type-card  { padding: 20px 18px 18px; border-radius: 18px; }
}

@media (max-height: 500px) and (orientation: landscape) {
  .picker-body    { padding-top: 24px; padding-bottom: 40px; gap: 20px; }
  .title-main     { font-size: clamp(2.8rem, 10vw, 4rem); }
  .title-top      { font-size: clamp(1rem, 3vw, 1.4rem); }
  .type-grid      { grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .type-card      { padding: 12px 12px 10px; }
}

@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .type-card          { border-width: 0.5px; }
  .type-card--active  { box-shadow: 0 0 0 1px var(--accent), 0 8px 20px var(--glow) !important; }
}
</style>