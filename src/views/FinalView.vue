<script setup>
import { ref, computed, onMounted } from 'vue'
import { dateStore } from '../store/useDate.js'

const pageIn  = ref(false)
const stampIn = ref(false)

/* ── Date type registry ── matches DateTypePicker exactly ── */
const TYPES = {
  coffee:    { emoji: '☕', label: 'Coffee Date',        c: '#f59e6b', a: '#c2682a', g: 'rgba(245,158,107,.20)', p: 'rgba(245,158,107,.07)' },
  food:      { emoji: '🍜', label: 'Food Trip',           c: '#fb7a6a', a: '#c23a28', g: 'rgba(251,122,106,.20)', p: 'rgba(251,122,106,.07)' },
  movie:     { emoji: '🎬', label: 'Movie Date',          c: '#818cf8', a: '#3730a3', g: 'rgba(129,140,248,.18)', p: 'rgba(129,140,248,.06)' },
  gaming:    { emoji: '🎮', label: 'Gaming Date',         c: '#34d399', a: '#047857', g: 'rgba(52,211,153,.18)',  p: 'rgba(52,211,153,.06)'  },
  creative:  { emoji: '🎨', label: 'Creative Date',       c: '#f472b6', a: '#9d174d', g: 'rgba(244,114,182,.18)', p: 'rgba(244,114,182,.06)' },
  cycling:   { emoji: '🚴', label: 'Cycling Together',    c: '#38bdf8', a: '#0369a1', g: 'rgba(56,189,248,.18)',  p: 'rgba(56,189,248,.06)'  },
  hiking:    { emoji: '🥾', label: 'Hiking Together',     c: '#86efac', a: '#166534', g: 'rgba(134,239,172,.18)', p: 'rgba(134,239,172,.06)' },
  latenight: { emoji: '🌙', label: 'Late Night Walk',     c: '#a78bfa', a: '#4c1d95', g: 'rgba(167,139,250,.18)', p: 'rgba(167,139,250,.06)' },
  study:     { emoji: '📚', label: 'Study Date',          c: '#fbbf24', a: '#92400e', g: 'rgba(251,191,36,.18)',  p: 'rgba(251,191,36,.06)'  },
  surprise:  { emoji: '🎁', label: 'Surprise Me',         c: '#f0abfc', a: '#86198f', g: 'rgba(240,171,252,.18)', p: 'rgba(240,171,252,.06)' },
  justmeet:  { emoji: '🤍', label: 'Just Wanna See You',  c: '#fda4af', a: '#9f1239', g: 'rgba(253,164,175,.18)', p: 'rgba(253,164,175,.06)' },
}

/* fallback to justmeet if nothing selected */
const t = computed(() => TYPES[dateStore.selectedType] ?? TYPES.justmeet)

/* ── Formatted date ── */
const fDate = (d) => {
  if (!d) return null
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })
}

/* ── Formatted time ── */
const fTime = (s) => {
  if (!s) return null
  const [h, m] = s.split(':')
  const hh = +h
  return `${hh % 12 || 12}:${m} ${hh >= 12 ? 'PM' : 'AM'}`
}

/* ── Unique receipt code ── */
const refCode = (() => {
  const y   = new Date().getFullYear()
  const mo  = String(new Date().getMonth() + 1).padStart(2, '0')
  const rnd = Math.floor(1000 + Math.random() * 9000)
  return `${y}·${mo}·${rnd}`
})()

/* ── Ambient petals ── */
const petals = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left:  (5 + Math.random() * 90).toFixed(1) + '%',
  delay: (Math.random() * 12).toFixed(2) + 's',
  dur:   (10 + Math.random() * 8).toFixed(2) + 's',
  size:  (10 + Math.random() * 10).toFixed(1) + 'px',
  sway:  (20 + Math.random() * 40).toFixed(1) + 'px',
  rot:   Math.floor(Math.random() * 360),
  sym:   ['❀','✿','⚘','✾'][i % 4],
}))

onMounted(() => {
  setTimeout(() => { pageIn.value  = true }, 60)
  setTimeout(() => { stampIn.value = true }, 1400)
})
</script>

<template>
  <div
    class="page"
    :class="{ 'page--in': pageIn }"
    :style="{ '--c': t.c, '--a': t.a, '--g': t.g, '--p': t.p }"
  >
    <!-- ░ ambient petals + blushes ░ -->
    <div class="amb" aria-hidden="true">
      <div class="blush b1"/>
      <div class="blush b2"/>
      <div class="blush b3"/>
      <div class="grain"/>
      <span
        v-for="p in petals" :key="p.id"
        class="petal"
        :style="{
          left: p.left,
          animationDelay: p.delay,
          animationDuration: p.dur,
          fontSize: p.size,
          '--sway': p.sway,
          '--rot': p.rot + 'deg',
        }"
      >{{ p.sym }}</span>
    </div>

    <main class="wrap">
      <article class="receipt" :class="{ 'receipt--in': pageIn }">

        <!-- top decorative band — accent color -->
        <div class="r-border-top" aria-hidden="true"/>

        <!-- ── HEADER ── -->
        <div class="r-head">
          <span class="r-wordmark">date receipt</span>
          <span class="r-ref">{{ refCode }}</span>
        </div>

        <!-- ── HERO ── -->
        <div class="r-hero">
          <div class="r-emo-wrap">
            <div class="r-halo" aria-hidden="true"/>
            <span class="r-emo">{{ t.emoji }}</span>
          </div>

          <div class="r-hero-text">
            <h1 class="r-name">{{ t.label }}</h1>
            <!-- Type badge — clearly shows what kind of date -->
            <div class="r-type-badge">
              <span class="rtb-dot" aria-hidden="true"/>
              <span class="rtb-label">{{ t.label }}</span>
            </div>
          </div>
        </div>

        <!-- ── TEAR LINE ── -->
        <div class="r-tear">
          <div class="notch notch--l" aria-hidden="true"/>
          <div class="tear-row" aria-hidden="true">
            <span v-for="i in 30" :key="i" class="tdot"/>
          </div>
          <div class="notch notch--r" aria-hidden="true"/>
        </div>

        <!-- ── DATA ROWS ── -->
        <div class="r-rows">

          <!-- Date type row — KEY: shows selected type from picker -->
          <div class="r-row">
            <span class="r-key">Date Type</span>
            <div class="r-val-group">
              <span class="r-type-emoji">{{ t.emoji }}</span>
              <span class="r-val r-val--accent">{{ t.label }}</span>
            </div>
          </div>

          <div class="r-line"/>

          <!-- When row -->
          <div class="r-row">
            <span class="r-key">When</span>
            <span class="r-val" :class="{ 'r-val--dim': !dateStore.selectedDate }">
              {{ fDate(dateStore.selectedDate) || 'to be decided' }}
            </span>
          </div>

          <div class="r-line"/>

          <!-- Time row -->
          <div class="r-row">
            <span class="r-key">Time</span>
            <span class="r-val" :class="{ 'r-val--dim': !dateStore.selectedTime }">
              {{ fTime(dateStore.selectedTime) || 'to be decided' }}
            </span>
          </div>

          <!-- Notes row — only renders when there's a note -->
          <template v-if="dateStore.notes">
            <div class="r-line"/>
            <div class="r-row r-row--col">
              <span class="r-key">Note</span>
              <span class="r-note">{{ dateStore.notes }}</span>
            </div>
          </template>

        </div>

        <!-- ── FOOTER ── -->
        <div class="r-foot">
          <div class="r-foot-orn">
            <span class="fo-rule"/>
            <span class="fo-gem">♡</span>
            <span class="fo-rule"/>
          </div>
          <p class="r-foot-msg">screenshot &amp; send to me 💌</p>
        </div>

        <!-- ── CONFIRMED STAMP ── -->
        <div class="stamp" :class="{ 'stamp--in': stampIn }" aria-hidden="true">
          <div class="stamp-bd">
            <span class="stamp-ico">💖</span>
            <span class="stamp-txt">confirmed</span>
          </div>
        </div>

      </article>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Crimson+Pro:ital,wght@0,400;1,400&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── PAGE ── */
.page {
  --c: #fda4af;
  --a: #9f1239;
  --g: rgba(253,164,175,.18);
  --p: rgba(253,164,175,.06);

  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow-x: hidden;

  /* warm cream gradient base */
  background:
    radial-gradient(ellipse 110% 70% at 15% 10%,  rgba(255,235,220,.85) 0%, transparent 55%),
    radial-gradient(ellipse  90% 60% at 88% 92%,  rgba(255,220,230,.70) 0%, transparent 52%),
    radial-gradient(ellipse  70% 50% at 50% 50%,  rgba(255,248,240,.60) 0%, transparent 60%),
    #fdf6ee;

  font-family: 'DM Sans', sans-serif;
  color: #2a1a14;
  opacity: 0;
  transition: opacity .7s ease;
}
.page--in { opacity: 1; }

/* ── AMBIENT ── */
.amb { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }

.blush {
  position: absolute; border-radius: 50%;
  animation: blushDrift 26s ease-in-out infinite alternate;
}
.b1 {
  width: min(500px,85vw); height: min(500px,85vw);
  background: radial-gradient(circle, rgba(255,180,200,.22), transparent 68%);
  top: -15%; left: -10%; animation-duration: 32s;
}
.b2 {
  width: min(380px,70vw); height: min(380px,70vw);
  background: radial-gradient(circle, rgba(255,210,170,.20), transparent 65%);
  bottom: -10%; right: -8%;
  opacity: .8; animation-duration: 20s; animation-delay: -9s;
}
.b3 {
  width: min(280px,55vw); height: min(280px,55vw);
  /* uses the accent color of the chosen date type */
  background: radial-gradient(circle, var(--g), transparent 65%);
  top: 38%; left: 30%;
  opacity: .6; animation-duration: 14s; animation-delay: -5s;
}
@keyframes blushDrift {
  from { transform: translate(0,0) scale(1); }
  to   { transform: translate(24px,40px) scale(1.08); }
}

/* grain overlay */
.grain {
  position: absolute; inset: 0; opacity: .030;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* falling petals */
.petal {
  position: absolute; top: -40px;
  color: var(--c); opacity: 0;
  animation: petalFall linear infinite;
  filter: blur(.3px);
}
@keyframes petalFall {
  0%   { opacity: 0;   transform: translateY(-20px) translateX(0)          rotate(0deg); }
  8%   { opacity: .55; }
  90%  { opacity: .30; }
  100% { opacity: 0;   transform: translateY(105vh) translateX(var(--sway)) rotate(var(--rot)); }
}

/* ── WRAP ── */
.wrap {
  position: relative; z-index: 2;
  max-width: 480px; margin: 0 auto;
  min-height: 100svh;
  padding:
    clamp(64px,12vw,108px)
    clamp(20px, 6vw, 36px)
    clamp(72px,12vw,100px);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}

/* ── RECEIPT CARD ── */
.receipt {
  width: 100%; position: relative;

  /* warm white paper look */
  background: rgba(255,252,248,.92);
  backdrop-filter: blur(20px) saturate(140%);
  -webkit-backdrop-filter: blur(20px) saturate(140%);

  border: 1px solid rgba(180,130,110,.16);
  border-top-color: rgba(255,255,255,.95);
  border-radius: 24px; overflow: hidden;

  box-shadow:
    0 2px 0 rgba(255,255,255,.9) inset,
    0 20px 60px rgba(160,90,60,.10),
    0  6px 20px rgba(160,90,60,.08),
    /* accent glow around card uses chosen date type color */
    0  0   80px var(--g);

  opacity: 0; transform: translateY(26px);
  transition:
    opacity .85s cubic-bezier(.16,1,.3,1),
    transform .85s cubic-bezier(.16,1,.3,1),
    box-shadow .4s ease;
}
.receipt--in { opacity: 1; transform: translateY(0); }
.receipt:hover {
  box-shadow:
    0 2px 0 rgba(255,255,255,.9) inset,
    0 26px 70px rgba(160,90,60,.14),
    0  8px 24px rgba(160,90,60,.10),
    0  0  110px var(--g);
  transform: translateY(-3px);
}

/* top accent band */
.r-border-top {
  height: 4px;
  background: linear-gradient(90deg,
    transparent 0%,
    color-mix(in srgb, var(--c) 45%, #e8c8b8) 20%,
    var(--c) 50%,
    color-mix(in srgb, var(--c) 45%, #e8c8b8) 80%,
    transparent 100%);
  opacity: .65;
}

/* ── HEADER ── */
.r-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: clamp(14px,3vw,18px) clamp(22px,5vw,32px);
  border-bottom: 1px solid rgba(160,100,80,.10);
}
.r-wordmark {
  font-family: 'DM Mono', monospace;
  font-size: 10px; letter-spacing: .28em; text-transform: uppercase;
  color: var(--c); opacity: .9;
}
.r-ref {
  font-family: 'DM Mono', monospace;
  font-size: 9px; letter-spacing: .10em;
  color: rgba(100,60,50,.28);
}

/* ── HERO ── */
.r-hero {
  display: flex; flex-direction: column; align-items: center;
  padding: clamp(28px,6vw,46px) clamp(22px,5vw,32px) clamp(24px,5vw,38px);
  gap: clamp(16px,3.5vw,22px);
  text-align: center;
}

.r-emo-wrap {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
}
.r-halo {
  position: absolute; inset: -22px; border-radius: 50%;
  background: radial-gradient(circle, var(--g), transparent 65%);
  filter: blur(16px);
  animation: haloPulse 5s ease-in-out infinite alternate;
}
@keyframes haloPulse {
  from { opacity: .5; transform: scale(.78); }
  to   { opacity: 1;  transform: scale(1.22); }
}
.r-emo {
  font-size: clamp(3.2rem,12vw,5rem);
  position: relative; z-index: 1;
  filter: drop-shadow(0 6px 20px var(--g));
  animation: emoFloat 5.5s ease-in-out infinite;
}
@keyframes emoFloat {
  0%,100% { transform: translateY(0) rotate(-3deg); }
  50%     { transform: translateY(-11px) rotate(5deg); }
}

.r-hero-text {
  display: flex; flex-direction: column; align-items: center; gap: 10px;
}

.r-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.9rem,7.5vw,3rem);
  font-weight: 600; line-height: 1.05; letter-spacing: -.01em;
  color: var(--a);
}

/* Visible type badge below the title */
.r-type-badge {
  display: inline-flex; align-items: center; gap: 7px;
  background: var(--p);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  border-radius: 100px;
  padding: 5px 14px 5px 10px;
}
.rtb-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--c);
  flex-shrink: 0;
  box-shadow: 0 0 6px var(--g);
}
.rtb-label {
  font-family: 'DM Mono', monospace;
  font-size: 9.5px; letter-spacing: .18em; text-transform: uppercase;
  color: var(--a); font-weight: 500;
}

/* ── TEAR LINE ── */
.r-tear {
  position: relative;
  display: flex; align-items: center;
}
.notch {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 20px; height: 20px; border-radius: 50%;
  background: #fdf6ee;
  box-shadow: 0 0 0 1px rgba(160,100,80,.10);
  z-index: 4;
}
.notch--l { left: -10px; }
.notch--r { right: -10px; }
.tear-row {
  display: flex; align-items: center; width: 100%;
  padding: 0 18px; overflow: hidden;
}
.tdot {
  display: block; flex: 1; height: 1.5px; border-radius: 2px;
  background: rgba(160,100,80,.14);
  margin: 0 2.5px;
}

/* ── DATA ROWS ── */
.r-rows {
  padding: clamp(4px,1vw,8px) clamp(22px,5vw,32px) clamp(4px,1vw,8px);
}
.r-row {
  display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
  padding: clamp(13px,3vw,17px) 0;
}
.r-row--col { flex-direction: column; gap: 7px; }

.r-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(160,100,80,.12), transparent);
}

.r-key {
  font-family: 'DM Mono', monospace;
  font-size: 10px; letter-spacing: .20em; text-transform: uppercase;
  color: rgba(100,60,50,.40); flex-shrink: 0;
}

.r-val {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(.87rem,2.5vw,.98rem);
  font-weight: 500; color: rgba(40,18,12,.78);
  text-align: right;
}
.r-val--dim {
  color: rgba(100,60,50,.30);
  font-style: italic; font-weight: 300;
}
/* accent style for the date type value */
.r-val--accent {
  color: var(--a);
  font-weight: 600;
  text-align: right;
}

/* date type row: icon + label grouped right */
.r-val-group {
  display: flex; align-items: center; gap: 6px;
  justify-content: flex-end;
}
.r-type-emoji {
  font-size: 1rem; line-height: 1;
}

.r-note {
  font-family: 'Crimson Pro', serif; font-style: italic;
  font-size: clamp(.92rem,2.6vw,1.06rem);
  color: rgba(100,60,50,.52); line-height: 1.65;
}

/* ── FOOTER ── */
.r-foot {
  border-top: 1px solid rgba(160,100,80,.10);
  padding: clamp(16px,3.5vw,22px) clamp(22px,5vw,32px);
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
}
.r-foot-orn {
  display: flex; align-items: center; gap: 12px;
}
.fo-rule {
  display: block; height: 1px; width: clamp(28px,7vw,48px);
  background: linear-gradient(90deg, transparent, rgba(160,100,80,.25));
}
.fo-rule:last-child {
  background: linear-gradient(90deg, rgba(160,100,80,.25), transparent);
}
.fo-gem {
  font-size: 12px; color: var(--c); opacity: .6;
  animation: heartBeat 2.8s ease-in-out infinite;
}
@keyframes heartBeat {
  0%,100% { transform: scale(1);    opacity: .6; }
  14%     { transform: scale(1.25); opacity: .9; }
  28%     { transform: scale(1);    opacity: .6; }
  42%     { transform: scale(1.15); opacity: .75; }
}
.r-foot-msg {
  font-family: 'Crimson Pro', serif; font-style: italic;
  font-size: clamp(.8rem,2.2vw,.92rem);
  color: rgba(100,60,50,.35); letter-spacing: .04em;
}

/* ── STAMP ── */
.stamp {
  position: absolute; top: 46%; right: clamp(18px,5vw,30px);
  transform: translateY(-50%) rotate(11deg) scale(0);
  transform-origin: center;
  transition: transform .7s cubic-bezier(.34,1.56,.64,1) 1s, opacity .5s ease 1s;
  opacity: 0; pointer-events: none; z-index: 10;
}
.stamp--in {
  transform: translateY(-50%) rotate(8deg) scale(1);
  opacity: 1;
}
.stamp-bd {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  border: 1.5px solid color-mix(in srgb, var(--c) 55%, transparent);
  border-radius: 11px; padding: 11px 18px;
  background: rgba(255,250,246,.88);
  backdrop-filter: blur(10px);
  box-shadow:
    0 4px 20px color-mix(in srgb, var(--c) 18%, transparent),
    0 0 0 4px color-mix(in srgb, var(--c) 7%, transparent);
}
.stamp-ico { font-size: 1.4rem; }
.stamp-txt {
  font-family: 'DM Mono', monospace;
  font-size: 8px; letter-spacing: .24em; text-transform: uppercase;
  color: var(--a); font-weight: 500;
}

/* ── RESPONSIVE ── */

/* ── Tiny phones: 360px and below ── */
@media (max-width: 374px) {
  .wrap         { padding-left: 12px; padding-right: 12px; }
  .stamp        { display: none; }
  .r-name       { font-size: 1.6rem; }
  .r-emo        { font-size: 2.6rem; }
  .r-type-badge { padding: 4px 9px 4px 7px; }
  .rtb-label    { font-size: 8px; letter-spacing: .12em; }
  .r-head       { padding: 12px 16px; }
  .r-hero       { padding: 22px 16px 18px; }
  .r-rows       { padding-left: 16px; padding-right: 16px; }
  .r-foot       { padding: 14px 16px; }
  /* prevent long date strings from overflowing */
  .r-val        { font-size: .8rem; word-break: break-word; text-align: right; }
  /* stack date-type row on very small screens */
  .r-val-group  { flex-wrap: wrap; justify-content: flex-end; }
}

/* ── Standard phones: 375–580px ── */
@media (min-width: 375px) and (max-width: 580px) {
  .wrap         { padding-left: 14px; padding-right: 14px; }
  /* stamp: hide on phones where it would overlap the hero text */
  .stamp        { display: none; }
  .r-name       { font-size: clamp(1.75rem, 6vw, 2.2rem); }
  .r-emo        { font-size: clamp(2.8rem, 10vw, 3.8rem); }
  .r-type-badge { padding: 5px 12px 5px 9px; }
  .rtb-label    { font-size: 9px; }
  .r-val        { font-size: clamp(.82rem, 2.4vw, .95rem); }
}

/* ── Tablets / large phones landscape: 580–768px ── */
@media (min-width: 580px) and (max-width: 768px) {
  .wrap   { max-width: 500px; }
  /* stamp reappears — enough horizontal room */
  .stamp  { display: block; }
  .r-name { font-size: clamp(2rem, 5.5vw, 2.6rem); }
  .r-emo  { font-size: clamp(3rem, 9vw, 4.2rem); }
}

/* ── Desktop: 768px+ ── */
@media (min-width: 768px) {
  .wrap     { max-width: 520px; padding-top: clamp(80px,8vw,110px); }
  .receipt  { border-radius: 28px; }
  .r-name   { font-size: clamp(2.4rem, 6vw, 3rem); }
}

/* ── Landscape phones (short viewport) ── */
@media (max-height: 500px) and (orientation: landscape) {
  .wrap         { padding-top: 32px; padding-bottom: 40px; justify-content: flex-start; }
  .r-hero       { padding-top: 20px; padding-bottom: 16px; gap: 12px; }
  .r-emo        { font-size: 2.4rem; }
  .r-halo       { display: none; }
  .r-name       { font-size: 1.7rem; }
  .r-type-badge { padding: 4px 10px; }
  .r-row        { padding: 10px 0; }
  .stamp        { top: 44%; }
}

/* ── High-DPR (AMOLED / Retina) — keep borders crisp ── */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .receipt        { border-width: 0.5px; }
  .r-type-badge   { border-width: 0.5px; }
  .r-line         { height: 0.5px; }
  .r-border-top   { height: 3px; }
}
</style>