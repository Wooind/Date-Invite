<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['next'])
const step = ref(0)

onMounted(() => {
  setTimeout(() => step.value = 1, 600)
  setTimeout(() => step.value = 2, 1600)
  setTimeout(() => step.value = 3, 2800)
})
</script>

<template>
  <div class="scene">

    <!-- ░░ BACKGROUND ░░ -->
    <div class="bg" aria-hidden="true">
      <div class="orb orb-a"/>
      <div class="orb orb-b"/>
      <div class="orb orb-c"/>
      <div class="orb orb-d"/>
      <div class="grain"/>
      <div class="vignette"/>
    </div>

    <!-- ░░ CARD ░░ -->
    <div class="card-wrap">
      <div class="card">
        <div class="card-shine" aria-hidden="true"/>

        <div class="card-body">

          <!-- Step 1 -->
          <Transition name="rise">
            <div v-if="step >= 1" class="block-heading">
              <div class="eyebrow-row">
                <span class="eyebrow-gem">✦</span>
                <span class="eyebrow">a little something for you</span>
                <span class="eyebrow-gem">✦</span>
              </div>
              <h1 class="heading">
                Hello,<br/>
                <em>Ms. OA</em>
              </h1>
            </div>
          </Transition>

          <!-- Step 2 -->
          <Transition name="rise">
            <div v-if="step >= 2" class="block-body">
              <div class="rule-wrap" aria-hidden="true">
                <span class="rule-line"/>
                <span class="rule-dot">♡</span>
                <span class="rule-line"/>
              </div>
              <p class="body-text">
                Someone took the time to make this<br/>
                just for you. Go ahead and see what's inside.
              </p>
            </div>
          </Transition>

          <!-- Step 3 -->
          <Transition name="rise">
            <div v-if="step >= 3" class="block-cta">
              <button class="btn" @click="emit('next')">
                <span class="btn-label">Open</span>
                <span class="btn-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 10h12M11 5l5 5-5 5"/>
                  </svg>
                </span>
              </button>
              <p class="cta-sub">Ayaw na ug pangutana, pindota na lang 😌</p>
            </div>
          </Transition>

        </div>

        <!-- bottom card decoration -->
        <div class="card-deco" aria-hidden="true">
          <span v-for="n in 5" :key="n" class="deco-dot" :style="{'--di': n}"/>
        </div>

      </div>

      <!-- glow under card -->
      <div class="card-floor" aria-hidden="true"/>
    </div>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font: inherit; border: none; cursor: pointer; background: none; }

/* ══════════════════════════════════════
   SCENE  —  deep plum, NOT pure black
══════════════════════════════════════ */
.scene {
  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(20px,5vw,48px) clamp(16px,4vw,32px);
  /* warm dark purple base — feels romantic, not cold */
  background:
    radial-gradient(ellipse 130% 80% at 10% 5%,  #2d0a42 0%, transparent 55%),
    radial-gradient(ellipse 100% 70% at 90% 95%,  #0f1535 0%, transparent 55%),
    radial-gradient(ellipse 80%  60% at 55% 50%,  #1e0730 0%, transparent 65%),
    #100818;
  font-family: 'DM Sans', sans-serif;
  -webkit-text-size-adjust: 100%;
}

/* ══════════════════════════════════════
   BACKGROUND ORBS  —  warmer & brighter
══════════════════════════════════════ */
.bg {
  position: fixed; inset: 0;
  z-index: 0; pointer-events: none; overflow: hidden;
}

.orb {
  position: absolute; border-radius: 50%;
  filter: blur(100px);
  will-change: transform;
  animation: orbDrift 24s ease-in-out infinite alternate;
}

/* Hot pink — top right, the main warmth source */
.orb-a {
  width: min(580px,90vw); height: min(580px,90vw);
  background: radial-gradient(circle, rgba(236,72,153,0.28), transparent 65%);
  top: -18%; right: -14%;
  animation-duration: 30s;
}
/* Soft violet — bottom left */
.orb-b {
  width: min(500px,82vw); height: min(500px,82vw);
  background: radial-gradient(circle, rgba(139,92,246,0.22), transparent 65%);
  bottom: -16%; left: -12%;
  animation-duration: 22s; animation-delay: -9s;
}
/* Rose gold — center, subtle warmth */
.orb-c {
  width: min(340px,60vw); height: min(340px,60vw);
  background: radial-gradient(circle, rgba(251,113,133,0.16), transparent 65%);
  top: 38%; left: 28%;
  animation-duration: 18s; animation-delay: -14s;
}
/* Mauve accent — top left */
.orb-d {
  width: min(220px,45vw); height: min(220px,45vw);
  background: radial-gradient(circle, rgba(192,132,252,0.13), transparent 65%);
  top: 8%; left: 8%;
  animation-duration: 14s; animation-delay: -6s;
}

@keyframes orbDrift {
  from { transform: translate(0,0) scale(1); }
  to   { transform: translate(22px,30px) scale(1.07); }
}

.grain {
  position: absolute; inset: 0; opacity: .032;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
}
.vignette {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(0,0,0,0.35) 100%);
}

/* ══════════════════════════════════════
   CARD WRAP
══════════════════════════════════════ */
.card-wrap {
  position: relative; z-index: 10;
  width: 100%; max-width: 480px;
}

/* ══════════════════════════════════════
   CARD  —  warmer glass, visible borders
══════════════════════════════════════ */
.card {
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  /* slightly more opaque so it's readable on the dark bg */
  background:
    linear-gradient(
      145deg,
      rgba(255,255,255,0.10) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(255,255,255,0.08) 100%
    );
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(36px) saturate(180%);
  -webkit-backdrop-filter: blur(36px) saturate(180%);
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.06) inset,
    0 1px 0 rgba(255,255,255,0.18) inset,
    0 24px 72px rgba(0,0,0,0.55),
    0 6px 20px rgba(0,0,0,0.32),
    0 0 100px rgba(236,72,153,0.12);
}

/* Top hairline glow */
.card-shine {
  position: absolute; top: 0; left: 8%; right: 8%; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.52), transparent);
  pointer-events: none; z-index: 1;
}

/* Card content */
.card-body {
  position: relative; z-index: 2;
  padding: clamp(36px,8vw,60px) clamp(28px,7vw,52px) clamp(20px,4vw,32px);
  display: flex; flex-direction: column; align-items: center;
  gap: clamp(22px,4vw,34px);
  text-align: center;
}

/* Bottom decorative dots */
.card-deco {
  display: flex; justify-content: center; align-items: center;
  gap: 8px;
  padding: 0 0 clamp(18px,4vw,28px);
  position: relative; z-index: 2;
}
.deco-dot {
  width: 5px; height: 5px; border-radius: 50%;
  background: linear-gradient(135deg, rgba(249,168,212,0.6), rgba(196,132,252,0.5));
  animation: dotBreathe 2.4s ease-in-out infinite;
  animation-delay: calc((var(--di) - 1) * 0.22s);
}
@keyframes dotBreathe {
  0%,100% { transform: scale(1); opacity: .45; }
  50%     { transform: scale(1.5); opacity: 1; }
}

/* Floor glow */
.card-floor {
  position: absolute;
  bottom: -32px; left: 12%; right: 12%;
  height: 64px;
  background: rgba(236,72,153,0.22);
  filter: blur(32px);
  border-radius: 50%;
  pointer-events: none;
}

/* ══════════════════════════════════════
   HEADING BLOCK
══════════════════════════════════════ */
.block-heading {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
}

.eyebrow-row {
  display: flex; align-items: center; gap: 10px;
}
.eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(.62rem,1.8vw,.72rem);
  font-weight: 300;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: rgba(249,168,212,.65);
}
.eyebrow-gem {
  font-size: .55rem;
  color: rgba(249,168,212,.6);
  animation: gemSpin 3s ease-in-out infinite;
}
@keyframes gemSpin {
  0%,100% { opacity:.4; transform: scale(.8) rotate(0deg); }
  50%     { opacity:1;  transform: scale(1.3) rotate(20deg); }
}

/* Large romantic serif headline */
.heading {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: clamp(3.2rem, 12vw, 5.6rem);
  line-height: .95;
  letter-spacing: -.01em;
  /* warm gradient — visible on dark background */
  background: linear-gradient(145deg, #fce4ec 0%, #f48fb1 35%, #ce93d8 70%, #b39ddb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 28px rgba(236,72,153,0.25));
}
/* The italic "there." — softer but still warm */
.heading em {
  font-style: italic;
  font-weight: 400;
  background: linear-gradient(135deg, rgba(249,168,212,0.7) 0%, rgba(192,132,252,0.65) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 18px rgba(192,132,252,0.2));
}

/* ══════════════════════════════════════
   BODY BLOCK
══════════════════════════════════════ */
.block-body {
  display: flex; flex-direction: column; align-items: center; gap: 14px;
  width: 100%;
}

.rule-wrap {
  display: flex; align-items: center; gap: 10px; width: 100%; justify-content: center;
}
.rule-line {
  flex: 1; max-width: 64px; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(249,168,212,0.3), transparent);
}
.rule-dot {
  font-size: .75rem;
  color: rgba(249,168,212,.45);
  animation: dotBreathe 3s ease-in-out infinite;
}

/* Body text — clearly legible on dark bg */
.body-text {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(.88rem, 2.4vw, 1rem);
  font-weight: 300;
  /* warm off-white — not pure white, not invisible gray */
  color: rgba(255,220,235,0.62);
  line-height: 1.85;
  letter-spacing: .02em;
  max-width: 320px;
}

/* ══════════════════════════════════════
   CTA BLOCK
══════════════════════════════════════ */
.block-cta {
  display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%;
}

/* Button — gradient pill, highly visible */
.btn {
  display: inline-flex; align-items: center;
  border-radius: 100px; overflow: hidden;
  /* warm pink→violet gradient — unmissable on dark bg */
  background: linear-gradient(135deg, #e91e8c 0%, #ad1457 50%, #7b1fa2 100%);
  box-shadow:
    0 6px 32px rgba(233,30,140,0.42),
    0 2px 8px rgba(0,0,0,0.3);
  -webkit-tap-highlight-color: transparent;
  transition:
    transform .32s cubic-bezier(.34,1.46,.64,1),
    box-shadow .26s ease;
}
.btn:hover {
  transform: translateY(-4px) scale(1.04);
  box-shadow:
    0 14px 48px rgba(233,30,140,0.62),
    0 4px 16px rgba(0,0,0,0.4);
}
.btn:active { transform: scale(.97); }

.btn-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .95rem;
  font-weight: 500;
  letter-spacing: .04em;
  color: rgba(255,255,255,.95);
  padding: 15px 22px 15px 28px;
  white-space: nowrap;
}

.btn-icon {
  display: flex; align-items: center; justify-content: center;
  width: 42px; height: 42px;
  margin: 4px 4px 4px 0;
  border-radius: 100px;
  /* semi-transparent dark so the arrow pops on the gradient */
  background: rgba(0,0,0,0.22);
  color: rgba(255,255,255,.9);
  flex-shrink: 0;
  transition: transform .3s cubic-bezier(.34,1.56,.64,1);
}
.btn-icon svg { width: 15px; height: 15px; }
.btn:hover .btn-icon { transform: translateX(3px); }

/* Caption under button — warmer pink tint so it's visible */
.cta-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(.72rem,1.9vw,.8rem);
  font-weight: 300;
  color: rgba(249,168,212,.38);
  letter-spacing: .04em;
  max-width: 280px;
  line-height: 1.5;
}

/* ══════════════════════════════════════
   TRANSITIONS
══════════════════════════════════════ */
.rise-enter-active {
  transition:
    opacity .9s cubic-bezier(.16,1,.3,1),
    transform .9s cubic-bezier(.16,1,.3,1);
}
.rise-enter-from { opacity: 0; transform: translateY(22px); }

/* ══════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════ */

/* Very small phones: 360px */
@media (max-width: 374px) {
  .card-body { padding: 28px 20px 16px; gap: 18px; }
  .heading { font-size: clamp(2.6rem, 15vw, 3.4rem); }
  .btn-label { font-size: .86rem; padding: 13px 16px 13px 20px; }
  .btn-icon { width: 38px; height: 38px; }
  .body-text { font-size: .82rem; }
  .cta-sub { font-size: .68rem; }
}

/* Standard Android 375–580px */
@media (min-width: 375px) and (max-width: 580px) {
  .card-body { padding: 32px 24px 16px; gap: 20px; }
  .heading { font-size: clamp(3rem, 13vw, 4rem); }
}

/* Landscape phones */
@media (max-height: 500px) and (orientation: landscape) {
  .scene { padding: 14px; }
  .card-body { padding: 22px 28px 12px; gap: 14px; }
  .heading { font-size: clamp(2.2rem, 8vw, 3rem); }
  .card-deco { padding-bottom: 14px; }
}

/* Tablet+ */
@media (min-width: 640px) {
  .card-wrap { max-width: 500px; }
}

/* High-DPR screens */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .card { border-width: 0.5px; }
}
</style>