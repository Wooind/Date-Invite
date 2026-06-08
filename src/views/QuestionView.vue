<script setup>
import { ref, computed } from 'vue'
import { noMessages, memes } from '../data/memes.js'
import { dateStore } from '../store/useDate.js'
import MemeCard from '../components/MemeCard.vue'

const emit = defineEmits(['yes', 'no'])
const noCount  = ref(0)
const showMeme = ref(false)

const currentMessage = computed(() =>
  noCount.value > 0
    ? noMessages[Math.min(noCount.value - 1, noMessages.length - 1)]
    : 'Can we go on a date?'
)
const currentMeme = computed(() => memes[Math.min(noCount.value - 1, memes.length - 1)])

const yesFontSize = computed(() => Math.min(14 + noCount.value * 2, 28) + 'px')
const yespadding  = computed(() => `${14 + noCount.value * 3}px ${28 + noCount.value * 6}px`)
const noScale     = computed(() => Math.max(1 - noCount.value * 0.08, 0.3))
const noOpacity   = computed(() => Math.max(1 - noCount.value * 0.09, 0.2))

function handleNo() {
  noCount.value++
  dateStore.noCount = noCount.value
  showMeme.value = noCount.value >= 1
}

/* stable petals */
const petals = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left:  (4 + Math.random() * 92).toFixed(1) + '%',
  delay: (Math.random() * 14).toFixed(2) + 's',
  dur:   (11 + Math.random() * 9).toFixed(2) + 's',
  size:  (11 + Math.random() * 10).toFixed(1) + 'px',
  sway:  (18 + Math.random() * 44).toFixed(1) + 'px',
  rot:   Math.floor(Math.random() * 360),
  sym:   ['❀','✿','⚘','✾'][i % 4],
}))
</script>

<template>
  <div class="scene">

    <div class="bg" aria-hidden="true">
      <div class="blush bl-a"/>
      <div class="blush bl-b"/>
      <div class="blush bl-c"/>
      <div class="blush bl-d"/>
      <div class="grain"/>
      <div class="vignette"/>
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

    <div class="card-wrap">
      <div class="card">

        <div class="card-top-bar" aria-hidden="true"/>
        <div class="card-shine"   aria-hidden="true"/>

        <Transition name="swap" mode="out-in">
          <div :key="currentMessage" class="q-block">

            <div class="q-icon-wrap">
              <div class="q-icon-halo" aria-hidden="true"/>
              <span class="q-icon">{{ noCount === 0 ? '💌' : '🥺' }}</span>
            </div>

            <h2 class="q-text" :class="{ 'q-italic': noCount > 0 }">
              {{ currentMessage }}
            </h2>

            <div v-if="noCount === 0" class="q-rule" aria-hidden="true">
              <span class="rule-line"/>
              <span class="rule-heart">♡</span>
              <span class="rule-line rule-line--r"/>
            </div>

          </div>
        </Transition>

        <Transition name="meme-in">
          <MemeCard
            v-if="showMeme && currentMeme"
            :meme="currentMeme"
            class="meme-slot"
          />
        </Transition>

        <div class="btn-row">

          <button
            class="btn-yes"
            :style="{ fontSize: yesFontSize, padding: yespadding }"
            @click="emit('yes')"
          >
            <span class="yes-shine" aria-hidden="true"/>
            <span class="yes-label">Yes!</span>
            <span class="yes-heart" aria-hidden="true">💖</span>
          </button>

          <button
            class="btn-no"
            :style="{
              transform: `scale(${noScale})`,
              opacity: noOpacity,
              transformOrigin: 'center'
            }"
            @click="handleNo"
          >
            No
          </button>

        </div>

        <Transition name="fade">
          <p v-if="noCount >= 8" class="hint-text">
            Even the button wants you to say yes.
          </p>
        </Transition>

      </div>

      <div class="card-floor" aria-hidden="true"/>
    </div>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font: inherit; border: none; cursor: pointer; background: none; outline: none; }

/* ── SCENE ── */
.scene {
  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(20px, 5vw, 48px) clamp(16px, 4vw, 32px);

  /* Richer, warmer background to contrast the white card */
  background:
    radial-gradient(ellipse 120% 75% at 12% 8%, rgba(255, 220, 205, 0.95) 0%, transparent 52%),
    radial-gradient(ellipse 100% 65% at 90% 95%, rgba(255, 190, 218, 0.85) 0%, transparent 50%),
    radial-gradient(ellipse 70% 55% at 50% 45%, rgba(255, 235, 225, 0.70) 0%, transparent 58%),
    #fdf0e6;

  font-family: 'DM Sans', sans-serif;
  -webkit-text-size-adjust: 100%;
}

/* ── AMBIENT ── */
.bg {
  position: fixed; inset: 0;
  z-index: 0; pointer-events: none; overflow: hidden;
}

.blush {
  position: absolute; border-radius: 50%;
  animation: blushDrift 28s ease-in-out infinite alternate;
}
.bl-a {
  width: min(650px, 95vw); height: min(650px, 95vw);
  background: radial-gradient(circle, rgba(255, 140, 170, 0.25), transparent 65%);
  top: -15%; right: -10%; animation-duration: 34s;
}
.bl-b {
  width: min(550px, 85vw); height: min(550px, 85vw);
  background: radial-gradient(circle, rgba(255, 175, 140, 0.22), transparent 65%);
  bottom: -15%; left: -10%; animation-duration: 22s; animation-delay: -10s;
}
.bl-c {
  width: min(400px, 70vw); height: min(400px, 70vw);
  background: radial-gradient(circle, rgba(230, 130, 170, 0.18), transparent 65%);
  top: 30%; left: 20%; animation-duration: 16s; animation-delay: -14s;
}
.bl-d {
  width: min(250px, 50vw); height: min(250px, 50vw);
  background: radial-gradient(circle, rgba(255, 190, 150, 0.20), transparent 65%);
  top: 10%; left: 10%; animation-duration: 12s; animation-delay: -4s;
}
@keyframes blushDrift {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(30px, 45px) scale(1.15); }
}

.grain {
  position: absolute; inset: 0; opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Deeper vignette to frame the bright card */
.vignette {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(180, 90, 80, 0.12) 100%);
}

.petal {
  position: absolute; top: -40px;
  color: #e0446e;
  opacity: 0;
  animation: petalFall linear infinite;
  filter: drop-shadow(0 2px 4px rgba(224, 68, 110, 0.2)) blur(0.5px);
}
@keyframes petalFall {
  0%   { opacity: 0;   transform: translateY(-20px) translateX(0)           rotate(0deg); }
  8%   { opacity: 0.55; }
  90%  { opacity: 0.25; }
  100% { opacity: 0;   transform: translateY(105vh)  translateX(var(--sway)) rotate(var(--rot)); }
}

/* ── CARD WRAP ── */
.card-wrap {
  position: relative; z-index: 10;
  width: 100%;
  max-width: 600px; /* INCREASED SIZE FOR PC */
}

/* ── CARD ── */
.card {
  position: relative;
  border-radius: 32px; /* Slightly rounder for a softer look */
  overflow: hidden;

  /* Richer frosted glass effect */
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 245, 248, 0.88) 100%);
  border: 1px solid rgba(255, 255, 255, 1);
  
  backdrop-filter: blur(28px) saturate(150%);
  -webkit-backdrop-filter: blur(28px) saturate(150%);

  /* Enhanced layered shadows for dramatic depth */
  box-shadow:
    0 4px 0 rgba(255, 255, 255, 0.8) inset,
    0 -1px 0 rgba(255, 255, 255, 0.4) inset,
    0 30px 70px rgba(160, 60, 70, 0.15),
    0 10px 25px rgba(160, 60, 70, 0.1),
    0 0 120px rgba(230, 90, 120, 0.2);

  /* Larger proportional padding */
  padding: clamp(40px, 8vw, 64px) clamp(28px, 6vw, 56px) clamp(32px, 6vw, 48px);
  display: flex; flex-direction: column;
  align-items: center;
  gap: clamp(24px, 5vw, 40px);
  text-align: center;
}

/* top accent gradient line - bolder */
.card-top-bar {
  position: absolute; top: 0; left: 0; right: 0; height: 5px;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(224, 68, 110, 0.5) 20%,
    rgba(224, 68, 110, 0.8) 50%,
    rgba(224, 68, 110, 0.5) 80%,
    transparent 100%);
  pointer-events: none; z-index: 2;
}

.card-shine {
  position: absolute; top: 5px; left: 5%; right: 5%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9), transparent);
  pointer-events: none; z-index: 1;
}

.card-floor {
  position: absolute;
  bottom: -35px; left: 10%; right: 10%; height: 70px;
  background: rgba(224, 68, 110, 0.18);
  filter: blur(35px); border-radius: 50%;
  pointer-events: none;
}

/* ── QUESTION BLOCK ── */
.q-block {
  display: flex; flex-direction: column; align-items: center;
  gap: clamp(16px, 3vw, 24px);
  width: 100%;
}

.q-icon-wrap {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center;
}
.q-icon-halo {
  position: absolute; inset: -20px; border-radius: 50%;
  background: radial-gradient(circle, rgba(224, 68, 110, 0.22), transparent 65%);
  filter: blur(14px);
  animation: haloPulse 4s ease-in-out infinite alternate;
}
@keyframes haloPulse {
  from { opacity: 0.6; transform: scale(0.85); }
  to   { opacity: 1;  transform: scale(1.35); }
}
.q-icon {
  font-size: clamp(3rem, 8vw, 4.2rem); /* Increased emoji size */
  display: block;
  filter: drop-shadow(0 6px 20px rgba(224, 68, 110, 0.35));
  animation: iconFloat 4s ease-in-out infinite;
  position: relative; z-index: 1;
}
@keyframes iconFloat {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50%      { transform: translateY(-12px) rotate(5deg); }
}

/* question text — VERY DARK mahogany for perfect contrast */
.q-text {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700; /* Bolder */
  font-size: clamp(2rem, 6.5vw, 3.2rem); /* Significantly Larger */
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: #2b0813; /* Almost black-burgundy, fixes the white-on-white issue completely */
  max-width: 26rem; /* Wider to accommodate larger text */
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8); /* Helps pop off any background variation */
}
/* Deep striking red/ruby for italics */
.q-italic {
  font-style: italic; font-weight: 600;
  color: #a81a3e; 
}

/* ornament rule */
.q-rule {
  display: flex; align-items: center; gap: 14px;
  width: 100%; justify-content: center;
  margin-top: -4px;
}
.rule-line {
  flex: 1; max-width: 70px; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(224, 68, 110, 0.4));
  border-radius: 2px;
}
.rule-line--r {
  background: linear-gradient(90deg, rgba(224, 68, 110, 0.4), transparent);
}
.rule-heart {
  font-size: 0.9rem; color: rgba(224, 68, 110, 0.7);
  animation: heartPulse 2.8s ease-in-out infinite;
  filter: drop-shadow(0 0 4px rgba(224, 68, 110, 0.4));
}
@keyframes heartPulse {
  0%, 100% { opacity: 0.7; transform: scale(1); }
  50%      { opacity: 1;   transform: scale(1.4); }
}

/* ── MEME SLOT ── */
.meme-slot {
  width: 100%; border-radius: 20px; overflow: hidden;
  box-shadow: 0 8px 24px rgba(160, 60, 70, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

/* ── BUTTONS ── */
.btn-row {
  display: flex; align-items: center; justify-content: center;
  gap: clamp(16px, 4vw, 24px);
  flex-wrap: wrap; width: 100%;
}

/* YES — More vibrant punchy gradient */
.btn-yes {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; gap: 10px;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600; color: #ffffff;
  background: linear-gradient(135deg, #ff4d79 0%, #e62053 50%, #b3103c 100%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow:
    0 0 32px rgba(230, 32, 83, 0.4),
    0 8px 25px rgba(179, 16, 60, 0.3),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.3s ease,
    font-size 0.3s ease,
    padding 0.3s ease;
  animation: yesPulse 2.8s ease-in-out infinite;
}
/* shimmer */
.yes-shine {
  position: absolute; top: 0; left: -110%;
  width: 55%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: skewX(-20deg);
  transition: left 0.6s ease;
  pointer-events: none;
}
.btn-yes:hover .yes-shine { left: 150%; }
.btn-yes:hover {
  transform: translateY(-5px) scale(1.08);
  box-shadow:
    0 0 60px rgba(230, 32, 83, 0.6),
    0 14px 40px rgba(179, 16, 60, 0.4),
    inset 0 1px 1px rgba(255, 255, 255, 0.5);
}
.btn-yes:active { transform: scale(0.96); }
@keyframes yesPulse {
  0%, 100% { box-shadow: 0 0 32px rgba(230, 32, 83, 0.4), 0 8px 25px rgba(179, 16, 60, 0.3); }
  50%      { box-shadow: 0 0 55px rgba(230, 32, 83, 0.65), 0 12px 30px rgba(179, 16, 60, 0.4); }
}

.yes-label { position: relative; z-index: 1; letter-spacing: 0.02em; }
.yes-heart {
  position: relative; z-index: 1; font-size: 1.15em;
  display: inline-block;
  animation: heartBeat 1.7s ease-in-out infinite;
}
@keyframes heartBeat {
  0%, 100% { transform: scale(1); }
  14%      { transform: scale(1.35); }
  28%      { transform: scale(1); }
  42%      { transform: scale(1.2); }
}

/* NO — better contrast, distinct button shape */
.btn-no {
  padding: 14px 28px; /* Slightly larger base */
  font-size: 1rem; font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  color: #7a3040; /* Darker tone for legibility */
  background: rgba(230, 180, 190, 0.25);
  border: 1px solid rgba(230, 180, 190, 0.5);
  border-radius: 100px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  backdrop-filter: blur(8px);
  transition:
    background 0.25s ease, color 0.25s ease,
    transform 0.3s ease, opacity 0.3s ease, border-color 0.2s ease;
}
.btn-no:hover {
  background: rgba(230, 150, 170, 0.35);
  color: #5a1e2e;
  border-color: rgba(230, 150, 170, 0.6);
}

/* ── HINT ── */
.hint-text {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic; font-weight: 500;
  font-size: clamp(0.95rem, 2.5vw, 1.1rem);
  color: rgba(140, 50, 70, 0.7); /* Darkened significantly for readability */
  text-align: center; letter-spacing: 0.04em;
}

/* ── TRANSITIONS ── */
.swap-enter-active,
.swap-leave-active { transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.swap-enter-from   { opacity: 0; transform: translateY(18px); }
.swap-leave-to     { opacity: 0; transform: translateY(-18px); }

.meme-in-enter-active { transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
.meme-in-enter-from   { opacity: 0; transform: scale(0.85) translateY(16px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s ease; }
.fade-enter-from, .fade-leave-to       { opacity: 0; }

/* ── RESPONSIVE ── */
@media (max-width: 374px) {
  .card { padding: 32px 20px 24px; gap: 20px; border-radius: 26px; }
  .q-text { font-size: clamp(1.7rem, 8vw, 2.1rem); }
  .q-icon { font-size: 2.5rem; }
  .btn-no { padding: 12px 22px; font-size: 0.9rem; }
}
@media (min-width: 375px) and (max-width: 580px) {
  .card { padding: 36px 26px 28px; gap: 24px; }
  .q-text { font-size: clamp(1.8rem, 7vw, 2.4rem); }
}
@media (max-height: 600px) and (orientation: landscape) {
  .scene { padding: 16px; }
  .card  { padding: 24px 32px; gap: 16px; border-radius: 24px; }
  .q-icon { font-size: 2.2rem; }
  .q-text { font-size: clamp(1.4rem, 4vw, 1.8rem); max-width: 30rem; }
}
@media (min-width: 768px) {
  .card-wrap { max-width: 600px; /* Expands nicely on tablets/PCs */ }
}
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .card { border-width: 0.5px; }
}
</style>