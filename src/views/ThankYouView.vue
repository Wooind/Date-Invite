<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import photo1 from '../assets/images/photo1.jpg'
import photo2 from '../assets/images/photo2.jpg'
import photo3 from '../assets/images/photo3.jpg'

defineEmits(['next'])

const letterOpen     = ref(false)
const letterVisible  = ref(false)
const sealBroken     = ref(false)
const letterWriting  = ref(false)
const particles      = ref([])
const envelopePulse  = ref(false)
const pageReady      = ref(false)

// ── polaroid gallery ────────────────────────────────
const memoriesRevealed = ref(false)
const visibleCards     = ref([])

// Each card has desktop transform state + mobile stagger offsets
const polaroids = [
  {
    src:          photo1,
    label:      'First Date',
    caption:    'our first photobooth together',
    color:      '#fce4ec',
    tapeAngle:  '-8deg',
    // entrance: fly in from left
    entranceFrom: 'translateX(-200px)',
    entranceTo:   'translateX(-120px) translateY(70px) rotate(-11deg) scale(0.94)',
    hoverState:   'translateX(-120px) translateY(58px) rotate(-5deg) scale(0.97)',
    delay: '0ms',
    zRest: 1,
  },
  {
    src:          photo2,
    label:      'Fav picture of us',
    caption:    'My personal favorite',
    color:      '#f3e5f5',
    tapeAngle:  '3deg',
    // entrance: drop in from top
    entranceFrom: 'translateY(-120px)',
    entranceTo:   'translateX(0) translateY(0) rotate(-2deg) scale(1.08)',
    hoverState:   'translateX(0) translateY(-16px) rotate(0deg) scale(1.06)',
    delay: '150ms',
    zRest: 3,
  },
  {
    src:          photo3,
    label:      'Peak Cuteness',
    caption:    'You at Your Cutest (According to Me)',
    color:      '#fff8e1',
    tapeAngle:  '7deg',
    // entrance: fly in from right
    entranceFrom: 'translateX(200px)',
    entranceTo:   'translateX(120px) translateY(85px) rotate(9deg) scale(0.96)',
    hoverState:   'translateX(120px) translateY(73px) rotate(5deg) scale(0.99)',
    delay: '300ms',
    zRest: 2,
  },
]

function revealMemories() {
  if (memoriesRevealed.value) return
  memoriesRevealed.value = true
  polaroids.forEach((_, i) => {
    setTimeout(() => visibleCards.value.push(i), i * 150 + 60)
  })
}

// ── particles ────────────────────────────────────────
const particleTypes = [
  { emoji: '🌸' }, { emoji: '🌺' }, { emoji: '🌼' },
  { emoji: '🍀' }, { emoji: '💐' }, { emoji: '🥀' },
  { emoji: '❤️' }, { emoji: '💕' }, { emoji: '💗' },
  { emoji: '💘' }, { emoji: '🌹' }, { emoji: '🍕' },
  { emoji: '😭' }, { emoji: '🥺' }, { emoji: '😅' },
  { emoji: '🫶' }, { emoji: '🦋' }, { emoji: '⭐' },
  { emoji: '✨' }, { emoji: '🎀' },
]

function createParticles() {
  const count = window.innerWidth < 640 ? 18 : 30
  particles.value = Array.from({ length: count }, (_, i) => {
    const type = particleTypes[Math.floor(Math.random() * particleTypes.length)]
    return {
      id: i,
      emoji: type.emoji,
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 8 + Math.random() * 10,
      size: 0.8 + Math.random() * 1.4,
      sway: (Math.random() - 0.5) * 80,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 4,
      opacity: 0.35 + Math.random() * 0.45,
    }
  })
}

// ── letter logic ─────────────────────────────────────
function openLetter() {
  sealBroken.value = true
  setTimeout(() => {
    letterVisible.value = true
    setTimeout(() => {
      letterOpen.value = true
      setTimeout(() => { letterWriting.value = true }, 600)
    }, 50)
  }, 400)
}

function closeLetter() {
  letterOpen.value    = false
  letterWriting.value = false
  setTimeout(() => {
    letterVisible.value = false
    sealBroken.value    = false
  }, 500)
}

let pulseInterval
onMounted(() => {
  createParticles()
  setTimeout(() => { pageReady.value = true }, 80)
  pulseInterval = setInterval(() => {
    envelopePulse.value = true
    setTimeout(() => { envelopePulse.value = false }, 1000)
  }, 3000)
})
onUnmounted(() => clearInterval(pulseInterval))
</script>

<template>
  <div class="ty-root" :class="{ 'ty-root--ready': pageReady }">

    <!-- ░░ BACKGROUND ░░ -->
    <div class="bg" aria-hidden="true">
      <div class="blob b1"/><div class="blob b2"/>
      <div class="blob b3"/><div class="blob b4"/>
      <div class="grain"/>
      <div class="vignette"/>
    </div>

    <!-- ░░ PARTICLES ░░ -->
    <div class="particles" aria-hidden="true">
      <span
        v-for="p in particles" :key="p.id"
        class="ptcl"
        :style="{
          left: p.left + '%',
          fontSize: p.size + 'rem',
          opacity: p.opacity,
          '--d': p.delay + 's',
          '--dur': p.duration + 's',
          '--sw': p.sway + 'px',
          '--r': p.rotation + 'deg',
          '--rs': p.rotationSpeed + 'turn',
        }"
      >{{ p.emoji }}</span>
    </div>

    <!-- ░░ SCROLL CONTENT ░░ -->
    <div class="page">

      <!-- ── HERO ─────────────────────────────── -->
      <section class="hero s-reveal" style="--si:0">
        <div class="sp-row" aria-hidden="true">
          <span class="sp sp1">✦</span>
          <span class="sp sp2">✧</span>
          <span class="sp sp3">✦</span>
        </div>
        <h1 class="hero-title">You Said Yes!</h1>
        <p class="hero-sub">Before you proceed pls read the letter and the mirror icon </p>
      </section>

      <!-- ── MAIN CARD: envelope ──────────────── -->
      <section class="main-card s-reveal" style="--si:1">
        <div class="card-shine" aria-hidden="true"/>
        <div class="env-zone">
          <p class="env-hint">
            <span class="hint-arr">↓</span>
            tap the letter
            <span class="hint-arr">↓</span>
          </p>
          <button
            class="env-btn"
            :class="{ 'env-btn--pulse': envelopePulse, 'env-btn--broken': sealBroken }"
            @click="openLetter"
            aria-label="Open the love letter"
          >
            <div class="env-graphic">
              <div class="env-back"/>
              <div class="env-body">
                <div class="env-fold env-fold--l"/>
                <div class="env-fold env-fold--r"/>
                <div class="env-lines">
                  <div class="env-line"/><div class="env-line env-line--s"/>
                </div>
              </div>
              <div class="env-flap" :class="{ 'env-flap--open': sealBroken }"/>
              <div class="env-seal" :class="{ 'env-seal--crack': sealBroken }">
                <span class="seal-icon">💌</span>
                <div class="crack c1"/><div class="crack c2"/><div class="crack c3"/>
              </div>
            </div>
            <span class="env-title">A Letter For You</span>
            <span class="env-sub">( click to unseal )</span>
          </button>
        </div>
        <div class="card-bottom-line" aria-hidden="true"/>
      </section>

      <!-- ── MEMORY BOARD ─────────────────────── -->
      <section class="memory-section s-reveal" style="--si:2">

        <!-- reveal button -->
        <Transition name="reveal-btn-t">
          <button
            v-if="!memoriesRevealed"
            class="reveal-btn"
            @click="revealMemories"
            aria-label="Reveal our memories"
          >
            <span class="rb-tape" aria-hidden="true"/>
            <span class="rb-inner">
              <span class="rb-icon">🎞️</span>
              <span class="rb-text">Open Our Moments</span>
              <span class="rb-sub">three little memories, just for you</span>
            </span>
            <span class="rb-shimmer" aria-hidden="true"/>
          </button>
        </Transition>

        <!-- scrapbook board -->
        <Transition name="board-t">
          <div v-if="memoriesRevealed" class="scrapbook-board">

            <!-- ambient glow behind cards -->
            <div class="board-glow" aria-hidden="true"/>

            <!-- floating sparkles in board -->
            <span class="board-sparkle bs1" aria-hidden="true">✦</span>
            <span class="board-sparkle bs2" aria-hidden="true">✧</span>
            <span class="board-sparkle bs3" aria-hidden="true">✦</span>

            <!-- the three polaroids, absolutely positioned -->
            <div
              v-for="(card, i) in polaroids"
              :key="i"
              class="polaroid"
              :class="[
                `polaroid--${i}`,
                { 'polaroid--visible': visibleCards.includes(i) }
              ]"
              :style="{
                '--entrance-from': card.entranceFrom,
                '--entrance-to':   card.entranceTo,
                '--hover-state':   card.hoverState,
                '--bg': card.color,
                '--delay': card.delay,
                '--z': card.zRest,
              }"
            >
              <!-- tape strip -->
              <div class="tape" :style="{ '--ta': card.tapeAngle }" aria-hidden="true"/>

              <!-- photo -->
              <div class="photo-area">
                <img
                  :src="card.src"
                  class="photo-img"
                  :alt="card.label"
                />
              </div>

              <!-- caption -->
              <div class="polaroid-caption">
                <span class="caption-label">{{ card.label }}</span>
                <span class="caption-sub">{{ card.caption }}</span>
              </div>
            </div>

          </div>
        </Transition>

      </section>

      <!-- ── CTA ──────────────────────────────── -->
      <section class="cta-section s-reveal" style="--si:3">
        <p class="cta-pre"></p>
        <button class="cta-btn" @click="$emit('next')">
          <span class="cta-inner">
            Continue
            <span class="cta-emoji"></span>
          </span>
          <span class="cta-glow" aria-hidden="true"/>
        </button>
      </section>

    </div><!-- /page -->

    <!-- ░░ LETTER OVERLAY ░░ -->
    <Transition name="overlay-t">
      <div
        v-if="letterVisible"
        class="overlay"
        @click.self="closeLetter"
        role="dialog"
        aria-modal="true"
      >
        <div class="paper" :class="{ 'paper--open': letterOpen }">
          <button class="paper-close" @click="closeLetter" aria-label="Close letter">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </button>
          <div class="paper-ornament" aria-hidden="true">
            <span v-for="d in 7" :key="d" class="orn-dot" :style="{'--di': d}"/>
          </div>
          <div class="paper-header">
            <span class="paper-rose">🌹</span>
            <p class="paper-from">Before you read this, I need you to know that this letter was written by a very pogi, majestic, nonchalant and totally unbiased boyfriend. (JK).</p>
            <div class="paper-rule"/>
          </div>
          <div class="paper-body" :class="{ 'paper-body--show': letterWriting }">
            <p class="ltr-greeting">Dear Ara,</p>
            <p class="ltr-para">This is my way of expressing my feelings for you through this letter. I'm sorry if it's only virtual and not physically made kasi eng eng ako sa arts eh HAHAHAHA. Anyways, I'm writing this letter to let you know just how much I love you.</p>
            <p class="ltr-para">I may not be the best at writing love letters, but I'm trying my best to express how much I love youuu. I hope na alam mo na ikaw ang pinaka gwapa na girl sakong eyes huhu. I can't even believe that you're already my girlfriend na. Crush raman tika sauna, and the way ka mo care sakoa is sooo deym maka-inlovee samot.</p>
            <p class="ltr-para">Every date nato is so memorable, and every time we spend time with each other, the more I fall for you especially kato date nato sa Ayala. You're literally the best part of this year. You've made me push myself to become better.</p>
            <p class="ltr-para">That's all I wanted to say, love. ❤️<br><br>
            Thank you for being you and for bringing so much happiness into my life. I may not always find the right words, but I hope you never forget how much you mean to me. I'm really grateful that I get to call you mine.<br><br>
            I love you, always.</p>
            <div class="ltr-sig">
              <span class="sig-closing">With too many feelings,</span>
              <span class="sig-name">— Dave adik sayo</span>
            </div>
            <div class="ltr-ps">
              <p><strong>P.S.</strong> No matter how much I love you, I still can't believe how scared you get over the smallest things. HAHAHAHA (ratolon kaayo ka).</p>
              <p><strong>P.P.S.</strong> Dal e ko chicharon gikan carcar ha.</p>
            </div>
          </div>
          <div class="paper-bottom" aria-hidden="true">
            <span v-for="n in 5" :key="n" class="bot-flower" :style="{'--fi': n}">🌸</span>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* ══════════════════════════════════════════════════════
   FONTS
══════════════════════════════════════════════════════ */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500&family=Caveat:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font: inherit; cursor: pointer; border: none; background: none; }

/* ══════════════════════════════════════════════════════
   ROOT & TOKENS
══════════════════════════════════════════════════════ */
.ty-root {
  --rose:      #e91e8c;
  --rose-d:    #ad1457;
  --rose-pale: #f9a8d4;
  --plum:      #7b1fa2;
  --gold:      #c9a84c;

  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow-x: hidden;
  background:
    radial-gradient(ellipse 140% 80% at 10% 0%,  #2a0545 0%, transparent 55%),
    radial-gradient(ellipse 100% 70% at 90% 100%, #0d1a40 0%, transparent 50%),
    radial-gradient(ellipse 80%  60% at 50% 50%,  #1a0530 0%, transparent 70%),
    #080412;
  font-family: 'DM Sans', sans-serif;
  opacity: 0;
  transition: opacity .7s ease;
}
.ty-root--ready { opacity: 1; }

/* ══════════════════════════════════════════════════════
   BACKGROUND
══════════════════════════════════════════════════════ */
.bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }

.blob {
  position: absolute; border-radius: 50%;
  filter: blur(88px);
  animation: blobDrift 20s ease-in-out infinite alternate;
}
.b1 {
  width: min(560px,85vw); height: min(560px,85vw);
  background: radial-gradient(circle, rgba(233,30,140,0.17), transparent 68%);
  top: -14%; left: -10%; animation-duration: 26s;
}
.b2 {
  width: min(440px,72vw); height: min(440px,72vw);
  background: radial-gradient(circle, rgba(123,31,162,0.15), transparent 68%);
  bottom: 8%; right: -8%; animation-duration: 20s; animation-delay: -7s;
}
.b3 {
  width: min(300px,58vw); height: min(300px,58vw);
  background: radial-gradient(circle, rgba(249,168,212,0.10), transparent 68%);
  top: 38%; left: 25%; animation-duration: 16s; animation-delay: -12s;
}
.b4 {
  width: min(200px,40vw); height: min(200px,40vw);
  background: radial-gradient(circle, rgba(201,168,76,0.08), transparent 68%);
  top: 18%; right: 18%; animation-duration: 22s; animation-delay: -4s;
}
@keyframes blobDrift {
  from { transform: translate(0,0) scale(1); }
  to   { transform: translate(30px,45px) scale(1.1); }
}

.grain {
  position: absolute; inset: 0; opacity: .026;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
}
.vignette {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.45) 100%);
}

/* ══════════════════════════════════════════════════════
   PARTICLES
══════════════════════════════════════════════════════ */
.particles { position: fixed; inset: 0; z-index: 1; pointer-events: none; overflow: hidden; }
.ptcl {
  position: absolute; top: -5%;
  display: inline-block; user-select: none;
  animation: ptclFall var(--dur) var(--d) linear infinite;
}
@keyframes ptclFall {
  0%   { transform: translateY(-60px) translateX(0) rotate(var(--r)); opacity: 0; }
  5%   { opacity: 1; }
  90%  { opacity: 1; }
  100% { transform: translateY(108vh) translateX(var(--sw)) rotate(calc(var(--r) + var(--rs) * 1turn)); opacity: 0; }
}

/* ══════════════════════════════════════════════════════
   PAGE WRAPPER
══════════════════════════════════════════════════════ */
.page {
  position: relative; z-index: 2;
  max-width: 720px; margin: 0 auto;
  padding: clamp(48px,8vw,84px) clamp(16px,5vw,32px) clamp(72px,11vw,108px);
  display: flex; flex-direction: column; align-items: center;
  /* tighter gap between envelope and gallery */
  gap: clamp(16px,3vw,24px);
}

.s-reveal {
  opacity: 0;
  animation: revealUp .85s calc(var(--si) * 0.15s) cubic-bezier(.16,1,.3,1) both;
}
.ty-root--ready .s-reveal { animation-play-state: running; }
@keyframes revealUp {
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ══════════════════════════════════════════════════════
   HERO
══════════════════════════════════════════════════════ */
.hero { text-align: center; width: 100%; }

.sp-row {
  display: flex; justify-content: center; align-items: center; gap: 14px;
  margin-bottom: 16px;
}
.sp { color: var(--rose-pale); font-size: 1.1rem; animation: sparkle 2.2s ease-in-out infinite; }
.sp1 { animation-delay: 0s; }
.sp2 { animation-delay: .4s; font-size: .8rem; color: var(--gold); }
.sp3 { animation-delay: .8s; }
@keyframes sparkle {
  0%,100% { opacity:.35; transform: scale(.8) rotate(0deg); }
  50%     { opacity:1;   transform: scale(1.25) rotate(20deg); }
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.8rem, 9vw, 5.2rem);
  font-weight: 700; line-height: 1.06;
  background: linear-gradient(135deg, #fce4ec 0%, #f48fb1 30%, #ce93d8 65%, #b39ddb 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  margin-bottom: 14px; letter-spacing: -.01em;
  filter: drop-shadow(0 0 32px rgba(233,30,140,0.2));
}
.hero-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(.88rem, 2.5vw, 1.02rem);
  font-style: italic; color: rgba(255,255,255,0.42); letter-spacing: .02em;
}

/* ══════════════════════════════════════════════════════
   MAIN CARD  (envelope)
══════════════════════════════════════════════════════ */
.main-card {
  width: 100%; position: relative;
  background: linear-gradient(135deg,
    rgba(255,255,255,0.07) 0%,
    rgba(255,255,255,0.03) 50%,
    rgba(255,255,255,0.06) 100%);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid rgba(255,255,255,0.10);
  border-radius: 28px; overflow: hidden;
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.04) inset,
    0 1px 0 rgba(255,255,255,0.14) inset,
    0 20px 60px rgba(0,0,0,0.38),
    0 4px 16px rgba(0,0,0,0.22),
    0 0 80px rgba(233,30,140,0.07);
}
.card-shine {
  position: absolute; top: 0; left: 8%; right: 8%; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
  pointer-events: none; z-index: 1;
}
.card-bottom-line {
  height: 1px; margin: 0 clamp(20px,5vw,36px);
  background: linear-gradient(90deg, transparent, rgba(249,168,212,0.18), transparent);
}

/* ── envelope zone ─────────────────────────────────── */
.env-zone {
  padding: clamp(28px,5vw,44px) clamp(20px,5vw,36px) clamp(20px,4vw,32px);
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.env-hint {
  display: flex; align-items: center; gap: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: .75rem; letter-spacing: .14em; text-transform: uppercase;
  color: rgba(249,168,212,.65);
  animation: hintBob 2.2s ease-in-out infinite;
}
.hint-arr { font-size: .9rem; }
@keyframes hintBob {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(6px); }
}

.env-btn {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  padding: 8px; outline: none; -webkit-tap-highlight-color: transparent;
  transition: transform .38s cubic-bezier(.34,1.56,.64,1);
}
.env-btn:hover { transform: translateY(-6px); }
.env-btn:active { transform: translateY(-2px) scale(.98); }

.env-graphic {
  position: relative; width: clamp(170px,46vw,230px); height: clamp(119px,32vw,161px);
  filter: drop-shadow(0 0 40px rgba(233,30,140,0.22)) drop-shadow(0 10px 30px rgba(0,0,0,0.4));
  transition: filter .4s ease;
}
.env-btn:hover .env-graphic {
  filter: drop-shadow(0 0 65px rgba(233,30,140,0.45)) drop-shadow(0 18px 48px rgba(0,0,0,0.5));
}
.env-btn--pulse .env-graphic { animation: envGlow 1s ease; }
@keyframes envGlow {
  50% { filter: drop-shadow(0 0 90px rgba(233,30,140,.7)) drop-shadow(0 10px 30px rgba(0,0,0,0.4)); }
}

.env-back  { position: absolute; inset: 0; border-radius: 12px; background: linear-gradient(160deg, #f5d0e8, #f8bbd9); }
.env-body  { position: absolute; inset: 0; border-radius: 12px; background: linear-gradient(170deg, #fff5fb, #fce4ec 55%, #f8bbd9); border: 1.5px solid rgba(244,143,177,0.45); overflow: hidden; }
.env-fold  { position: absolute; bottom: 0; height: 60%; width: 52%; }
.env-fold--l { left: 0; background: linear-gradient(135deg, #fce4ec, #f9a8d4 80%); clip-path: polygon(0 100%,100% 100%,0 0); }
.env-fold--r { right: 0; background: linear-gradient(225deg, #fce4ec, #f9a8d4 80%); clip-path: polygon(0 100%,100% 100%,100% 0); }
.env-lines { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; padding: 0 24px; padding-top: 20px; }
.env-line  { height: 2px; width: 100%; border-radius: 2px; background: rgba(206,147,216,0.22); }
.env-line--s { width: 55%; }

.env-flap {
  position: absolute; top: 0; left: 0; right: 0; z-index: 4; height: 52%;
  background: linear-gradient(160deg, #f48fb1, #f06292);
  clip-path: polygon(0 0,100% 0,50% 96%);
  border-radius: 12px 12px 0 0; transform-origin: top center;
  transition: transform .6s cubic-bezier(.34,1.56,.64,1), opacity .4s ease;
}
.env-flap--open { transform: perspective(240px) rotateX(-175deg); opacity: 0; }

.env-seal {
  position: absolute; bottom: -20px; left: 50%; transform: translateX(-50%);
  width: 46px; height: 46px; border-radius: 50%; z-index: 5;
  background: conic-gradient(from 0deg, #c2185b, #880e4f, #ad1457, #c2185b);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 18px rgba(194,24,91,0.55), 0 0 0 2px rgba(255,255,255,0.1) inset;
  transition: box-shadow .35s ease; overflow: hidden;
}
.env-btn:hover .env-seal { box-shadow: 0 6px 32px rgba(194,24,91,0.8), 0 0 0 2px rgba(255,255,255,0.18) inset; }
.seal-icon { font-size: 1.3rem; position: relative; z-index: 2; }
.crack { position: absolute; border-radius: 1px; background: rgba(255,220,220,0.9); opacity: 0; transition: opacity .25s ease; z-index: 3; }
.c1 { width: 1.5px; height: 65%; top: 17%; left: 35%; transform: rotate(18deg); }
.c2 { width: 1.5px; height: 45%; top: 28%; left: 58%; transform: rotate(-28deg); }
.c3 { width: 1px;   height: 35%; top: 45%; left: 22%; transform: rotate(50deg); }
.env-seal--crack .crack { opacity: 1; }
.env-seal--crack { animation: sealBreak .4s cubic-bezier(.36,.07,.19,.97); }
@keyframes sealBreak {
  0%  { transform: translateX(-50%) scale(1); }
  35% { transform: translateX(-50%) scale(1.35) rotate(-5deg); }
  70% { transform: translateX(-50%) scale(.9) rotate(8deg); }
  100%{ transform: translateX(-50%) scale(1) rotate(0deg); }
}
.env-title {
  display: block; font-family: 'Playfair Display', serif; font-style: italic;
  font-size: clamp(.92rem,2.6vw,1.08rem); color: rgba(249,168,212,.9); margin-top: 10px;
}
.env-sub {
  display: block; font-family: 'DM Sans', sans-serif;
  font-size: .68rem; letter-spacing: .14em; text-transform: uppercase;
  color: rgba(255,255,255,.25);
}

/* ══════════════════════════════════════════════════════
   MEMORY SECTION  (button + scrapbook board)
══════════════════════════════════════════════════════ */
.memory-section {
  width: 100%;
  display: flex; flex-direction: column; align-items: center;
  /* tighter top margin, generous bottom for the layered cards */
  padding-top: 4px;
  padding-bottom: clamp(16px,4vw,28px);
}

/* ── reveal button ─────────────────────────────────── */
.reveal-btn-t-leave-active { transition: opacity .28s ease, transform .28s ease; }
.reveal-btn-t-leave-to     { opacity: 0; transform: translateY(-10px) scale(.94); }

.reveal-btn {
  position: relative; overflow: hidden;
  display: flex; flex-direction: column; align-items: center;
  border-radius: 20px;
  padding: clamp(20px,3.5vw,28px) clamp(36px,8vw,60px);
  outline: none; -webkit-tap-highlight-color: transparent; cursor: pointer;
  background: linear-gradient(145deg,
    rgba(255,255,255,0.09) 0%,
    rgba(255,255,255,0.04) 50%,
    rgba(255,255,255,0.07) 100%);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid rgba(249,168,212,0.18);
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.05) inset,
    0 1px 0 rgba(255,255,255,0.16) inset,
    0 12px 48px rgba(0,0,0,0.3),
    0 0 60px rgba(233,30,140,0.06);
  transition: transform .42s cubic-bezier(.34,1.56,.64,1), box-shadow .38s ease, border-color .3s ease;
}
.reveal-btn:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: rgba(249,168,212,0.38);
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.08) inset,
    0 1px 0 rgba(255,255,255,0.20) inset,
    0 20px 64px rgba(0,0,0,0.35),
    0 0 80px rgba(233,30,140,0.14);
}
.reveal-btn:active { transform: translateY(-2px) scale(.98); }

.rb-tape {
  position: absolute; top: -5px; left: 50%; transform: translateX(-50%);
  width: 56px; height: 18px;
  background: rgba(249,168,212,0.18); border-radius: 3px;
  border: 1px solid rgba(249,168,212,0.25); backdrop-filter: blur(4px);
}
.rb-tape::before {
  content: ''; position: absolute; inset: 3px; border-radius: 2px;
  background: repeating-linear-gradient(90deg,
    transparent 0px, transparent 4px,
    rgba(249,168,212,0.12) 4px, rgba(249,168,212,0.12) 5px);
}

.rb-inner {
  display: flex; flex-direction: column; align-items: center; gap: 7px;
  position: relative; z-index: 1; margin-top: 8px;
}
.rb-icon {
  font-size: clamp(1.8rem,5vw,2.4rem); display: block;
  animation: filmJiggle 3s ease-in-out infinite;
}
@keyframes filmJiggle {
  0%,100% { transform: scale(1) rotate(-4deg); }
  50%     { transform: scale(1.12) rotate(4deg); }
}
.rb-text {
  font-family: 'Playfair Display', serif; font-style: italic;
  font-size: clamp(1rem,3vw,1.22rem); color: rgba(249,168,212,0.92);
  letter-spacing: .01em; white-space: nowrap;
}
.rb-sub {
  font-family: 'DM Sans', sans-serif; font-size: clamp(.68rem,1.8vw,.75rem);
  color: rgba(255,255,255,.28); letter-spacing: .1em; text-transform: uppercase;
}
.rb-shimmer {
  position: absolute; inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%);
  background-size: 200% 100%;
  animation: shimmerSweep 3.5s ease-in-out infinite; pointer-events: none;
}
@keyframes shimmerSweep {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ══════════════════════════════════════════════════════
   SCRAPBOOK BOARD  –  desktop triangle layout
══════════════════════════════════════════════════════ */
.board-t-enter-active { transition: opacity .4s ease; }
.board-t-enter-from  { opacity: 0; }

.scrapbook-board {
  position: relative;
  width: 100%;
  max-width: 720px;
  /* height must be tall enough to contain the stacked triangle:
     hero card is ~260px tall, card1/3 drop 70–85px below */
  height: 420px;
  margin-top: 8px;
}

/* ambient glow behind the whole board */
.board-glow {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 70%; height: 70%;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(233,30,140,0.13) 0%, rgba(123,31,162,0.07) 50%, transparent 72%);
  filter: blur(36px);
  pointer-events: none;
}

/* floating board sparkles */
.board-sparkle {
  position: absolute; pointer-events: none;
  color: rgba(249,168,212,0.35); font-size: .65rem;
  animation: sparkle 3s ease-in-out infinite;
}
.bs1 { top: 18%; left: 10%; animation-delay: 0s; }
.bs2 { top: 10%; right: 12%; animation-delay: 1.1s; font-size: .5rem; }
.bs3 { bottom: 14%; left: 50%; animation-delay: .6s; }

/* ── POLAROID BASE ─────────────────────────────────── */
.polaroid {
  position: absolute;
  width: 220px;
  height: 260px;
  /* thick white frame — 12px sides, 18px bottom */
  padding: 12px 12px 18px;
  background: linear-gradient(150deg, #fffefb 0%, #fdf9f3 60%, #fff8f5 100%);
  border-radius: 3px;
  box-shadow:
    0 2px 4px rgba(0,0,0,0.06),
    0 8px 20px rgba(0,0,0,0.14),
    0 18px 40px rgba(0,0,0,0.25),
    0 1px 0 rgba(255,255,255,0.9) inset;
  /* start invisible at entrance-from position */
  transform: var(--entrance-from);
  opacity: 0;
  transition:
    transform .7s cubic-bezier(.16,1,.3,1) var(--delay),
    opacity   .56s ease var(--delay),
    box-shadow .32s ease,
    z-index 0s;
  z-index: var(--z);
  will-change: transform, opacity;
}
/* resting positions once visible */
.polaroid--visible { opacity: 1; transform: var(--entrance-to); }

/* ── desktop hover – each card has its own target ───── */
@media (hover: hover) {
  .polaroid--0:hover {
    transform: translateX(-120px) translateY(58px) rotate(-5deg) scale(0.97);
    box-shadow:
      0 4px 8px rgba(0,0,0,0.09),
      0 16px 36px rgba(0,0,0,0.22),
      0 36px 60px rgba(0,0,0,0.22),
      0 1px 0 rgba(255,255,255,0.9) inset;
    z-index: 10;
  }
  .polaroid--1:hover {
    transform: translateX(0) translateY(-16px) rotate(0deg) scale(1.06);
    box-shadow:
      0 6px 12px rgba(0,0,0,0.10),
      0 22px 48px rgba(0,0,0,0.26),
      0 44px 72px rgba(0,0,0,0.22),
      0 1px 0 rgba(255,255,255,0.9) inset;
    z-index: 10;
  }
  .polaroid--2:hover {
    transform: translateX(120px) translateY(73px) rotate(5deg) scale(0.99);
    box-shadow:
      0 4px 8px rgba(0,0,0,0.09),
      0 16px 36px rgba(0,0,0,0.22),
      0 36px 60px rgba(0,0,0,0.22),
      0 1px 0 rgba(255,255,255,0.9) inset;
    z-index: 10;
  }
}

/* ── mobile tap feedback ─────────────────────────────── */
@media (hover: none) {
  .polaroid:active {
    transform: scale(1.04);
    box-shadow:
      0 4px 16px rgba(233,30,140,0.14),
      0 16px 44px rgba(0,0,0,0.24),
      0 0 0 2px rgba(249,168,212,0.28);
    z-index: 10;
  }
}

/* ── centering: all 3 cards pivot around the board center ── */
/* Card 0 (First Date): left wing of triangle */
.polaroid--0 { left: 50%; top: 50%; margin-left: -110px; margin-top: -130px; }
/* Card 1 (Cute Enough to Keep): center hero */
.polaroid--1 { left: 50%; top: 50%; margin-left: -110px; margin-top: -130px; }
/* Card 2 (Favorite): right wing of triangle */
.polaroid--2 { left: 50%; top: 50%; margin-left: -110px; margin-top: -130px; }

/* ── tape strip ─────────────────────────────────────── */
.tape {
  position: absolute;
  top: -11px; left: 50%; transform: translateX(-50%) rotate(var(--ta));
  width: 62px; height: 20px;
  background: rgba(255,235,200,0.75);
  border-radius: 2px;
  border: 1px solid rgba(200,170,120,0.22);
  z-index: 2;
  opacity: 0.75;
}
.tape::before {
  content: ''; position: absolute; inset: 3px; border-radius: 1px;
  background: repeating-linear-gradient(90deg,
    transparent 0px, transparent 5px,
    rgba(170,130,90,0.08) 5px, rgba(170,130,90,0.08) 6px);
}

/* ── photo area ─────────────────────────────────────── */
.photo-area {
  width: 100%;
  /* fill all space except the bottom caption padding */
  height: calc(100% - 46px);
  border-radius: 2px; overflow: hidden;
}

.photo-placeholder {
  width: 100%; height: 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E"),
    linear-gradient(155deg, var(--bg, #fce4ec), color-mix(in srgb, var(--bg, #fce4ec) 68%, #d4a0b8));
}
.photo-img {
  width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 2px;
}
.ph-icon { font-size: 2rem; opacity: .5; display: block; }
.ph-text {
  font-family: 'Caveat', cursive; font-size: .78rem;
  color: rgba(80,30,55,0.35); letter-spacing: .04em;
}

/* ── caption area ───────────────────────────────────── */
.polaroid-caption {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 46px; padding: 6px 10px 8px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
}
.caption-label {
  display: block; font-family: 'Caveat', cursive; font-weight: 600;
  font-size: 1.15rem; color: #5a2040; letter-spacing: .02em; line-height: 1.15;
}
.caption-sub {
  display: block; font-family: 'Caveat', cursive;
  font-size: .78rem; color: rgba(120,55,85,0.58); letter-spacing: .01em;
}

/* ══════════════════════════════════════════════════════
   MOBILE  –  staggered left/right stack (not triangle)
══════════════════════════════════════════════════════ */
@media (max-width: 600px) {
  .scrapbook-board {
    /* switch to static flow for mobile */
    position: relative;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    padding: 24px 0 20px;
  }

  /* reset all absolute positioning */
  .polaroid {
    position: relative !important;
    left: auto !important; top: auto !important;
    margin: 0 !important;
  }

  /* mobile resting transforms — slight left/right offsets */
  .polaroid--0.polaroid--visible {
    transform: translateX(-10px) rotate(-3deg) !important;
    margin-top: 0 !important;
    margin-bottom: -28px !important;
  }
  .polaroid--1.polaroid--visible {
    transform: translateX(15px) rotate(2deg) !important;
    margin-bottom: -28px !important;
  }
  .polaroid--2.polaroid--visible {
    transform: translateX(-5px) rotate(-2deg) !important;
  }

  /* mobile entrance: just fade up, no big fly-in */
  .polaroid--0 { transform: translateY(30px); }
  .polaroid--1 { transform: translateY(30px); }
  .polaroid--2 { transform: translateY(30px); }

  /* hover-targeted states become tap states */
  .polaroid--0:active { transform: translateX(-10px) rotate(-1deg) scale(1.04) !important; }
  .polaroid--1:active { transform: translateX(15px)  rotate(0deg)  scale(1.04) !important; }
  .polaroid--2:active { transform: translateX(-5px)  rotate(-1deg) scale(1.04) !important; }
}

/* ══════════════════════════════════════════════════════
   CTA
══════════════════════════════════════════════════════ */
.cta-section {
  display: flex; flex-direction: column; align-items: center; gap: 14px;
  width: 100%;
  /* extra top margin to clear the board's tall triangle */
  margin-top: clamp(20px,5vw,40px);
}
.cta-pre {
  font-family: 'DM Sans', sans-serif;
  font-style: italic; font-size: clamp(.82rem,2.2vw,.92rem);
  color: rgba(255,255,255,.30);
}
.cta-btn {
  position: relative; overflow: hidden;
  border-radius: 100px; padding: 0; outline: none;
  -webkit-tap-highlight-color: transparent;
  box-shadow: 0 6px 36px rgba(233,30,140,0.38);
  transition: transform .38s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease;
}
.cta-btn:hover { transform: scale(1.05) translateY(-3px); box-shadow: 0 12px 52px rgba(233,30,140,0.6); }
.cta-btn:active { transform: scale(.97); }
.cta-inner {
  display: flex; align-items: center; gap: 9px; position: relative; z-index: 1;
  padding: clamp(14px,3.5vw,18px) clamp(32px,8vw,52px);
  background: linear-gradient(135deg, #e91e8c 0%, #ad1457 55%, #7b1fa2 100%);
  border-radius: 100px; font-family: 'DM Sans', sans-serif;
  font-size: clamp(.95rem,2.5vw,1.05rem); font-weight: 500; color: white; letter-spacing: .02em;
}
.cta-emoji { font-size: 1.2em; display: inline-block; animation: emojiJiggle 2s ease-in-out infinite; }
@keyframes emojiJiggle {
  0%,100% { transform: rotate(-8deg) scale(1); }
  50%     { transform: rotate(8deg) scale(1.2); }
}
.cta-glow {
  position: absolute; inset: 0; border-radius: inherit;
  background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent); pointer-events: none;
}

/* ══════════════════════════════════════════════════════
   OVERLAY & LETTER PAPER
══════════════════════════════════════════════════════ */
.overlay {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(5,1,14,0.87);
  backdrop-filter: blur(12px) saturate(140%); -webkit-backdrop-filter: blur(12px) saturate(140%);
  display: flex; align-items: center; justify-content: center;
  padding: clamp(12px,4vw,32px); overflow-y: auto;
}
.overlay-t-enter-active { transition: opacity .4s ease; }
.overlay-t-leave-active { transition: opacity .35s ease; }
.overlay-t-enter-from, .overlay-t-leave-to { opacity: 0; }

.paper {
  position: relative; width: 100%; max-width: 560px; border-radius: 20px;
  padding: clamp(28px,6vw,52px) clamp(24px,6vw,52px);
  max-height: 90svh; overflow-y: auto;
  background:
    repeating-linear-gradient(transparent, transparent 27px, rgba(194,24,91,0.08) 27px, rgba(194,24,91,0.08) 28px),
    linear-gradient(155deg, #fffef8 0%, #fdf4ec 40%, #fef6f9 70%, #fdf9f0 100%);
  box-shadow:
    0 0 100px rgba(194,24,91,0.2),
    0 40px 100px rgba(0,0,0,0.65),
    inset 0 1px 0 rgba(255,255,255,0.95),
    inset 4px 0 12px rgba(194,24,91,0.03);
  border-left: 3px solid rgba(194,24,91,0.12);
  opacity: 0; transform: translateY(50px) scale(.9) rotate(-1.5deg);
  transition: all .6s cubic-bezier(.34,1.46,.64,1);
}
.paper--open { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
.paper::-webkit-scrollbar { width: 4px; }
.paper::-webkit-scrollbar-track { background: transparent; }
.paper::-webkit-scrollbar-thumb { background: rgba(194,24,91,.2); border-radius: 4px; }

.paper-close {
  position: sticky; top: 0; left: 100%; float: right;
  width: 34px; height: 34px; border-radius: 50%;
  background: rgba(194,24,91,0.1); border: 1px solid rgba(194,24,91,0.22);
  color: #880e4f; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .2s ease, transform .25s ease; z-index: 10;
}
.paper-close:hover { background: rgba(194,24,91,.22); transform: scale(1.08) rotate(90deg); }

.paper-ornament { display: flex; justify-content: center; gap: 7px; margin-bottom: 22px; clear: both; }
.orn-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: linear-gradient(135deg, #f48fb1, #ce93d8);
  animation: dotPop 2.2s ease-in-out infinite;
  animation-delay: calc((var(--di) - 1) * 0.2s);
}
@keyframes dotPop {
  0%,100% { transform: scale(1); opacity: .55; }
  50%     { transform: scale(1.45); opacity: 1; }
}

.paper-header { text-align: center; margin-bottom: 24px; }
.paper-rose { font-size: 2.4rem; display: block; margin-bottom: 10px; animation: roseRock 4.5s ease-in-out infinite; }
@keyframes roseRock {
  0%,100% { transform: rotate(-8deg) scale(1); }
  50%     { transform: rotate(8deg) scale(1.12); }
}
.paper-from {
  font-family: 'Lora', serif; font-style: italic; font-size: clamp(.75rem,2vw,.86rem);
  color: #ad1457; letter-spacing: .04em; line-height: 1.6; max-width: 360px; margin: 0 auto;
}
.paper-rule { width: 80px; height: 2px; margin: 14px auto 0; background: linear-gradient(90deg, transparent, #f48fb1, transparent); }

.paper-body { opacity: 0; transition: opacity .9s ease; }
.paper-body--show { opacity: 1; }

.ltr-greeting { font-family: 'Playfair Display', serif; font-style: italic; font-weight: 600; font-size: clamp(1.1rem,3vw,1.35rem); color: #880e4f; margin-bottom: 22px; }
.ltr-para { font-family: 'Lora', serif; font-size: clamp(.9rem,2.5vw,1.02rem); color: #4a1942; line-height: 1.9; margin-bottom: 18px; }
.ltr-sig { margin-top: 30px; padding-top: 18px; border-top: 1px solid rgba(244,143,177,.28); display: flex; flex-direction: column; gap: 6px; }
.sig-closing { font-family: 'Lora', serif; font-style: italic; font-size: clamp(.9rem,2.2vw,1rem); color: #7b3060; }
.sig-name { font-family: 'Playfair Display', serif; font-weight: 600; font-size: clamp(1rem,2.8vw,1.2rem); color: #c2185b; }
.ltr-ps { margin-top: 22px; padding: 16px 18px; background: rgba(194,24,91,0.05); border-left: 3px solid rgba(244,143,177,.4); border-radius: 0 10px 10px 0; }
.ltr-ps p { font-family: 'Lora', serif; font-size: clamp(.8rem,2.2vw,.92rem); color: #6d1b5e; line-height: 1.75; margin-bottom: 8px; }
.ltr-ps p:last-child { margin-bottom: 0; }
.ltr-ps strong { color: #c2185b; }

.paper-bottom { display: flex; justify-content: center; gap: 10px; margin-top: 28px; }
.bot-flower {
  font-size: 1.15rem; display: inline-block;
  animation: floatDeco 3.2s ease-in-out infinite;
  animation-delay: calc((var(--fi) - 1) * 0.35s);
}
@keyframes floatDeco {
  0%,100% { transform: translateY(0) rotate(-5deg); }
  50%     { transform: translateY(-7px) rotate(5deg); }
}

/* ══════════════════════════════════════════════════════
   MISC RESPONSIVE TWEAKS
══════════════════════════════════════════════════════ */
@media (max-width: 440px) {
  .paper { border-radius: 16px; }
  .reveal-btn { padding: 18px 26px; }
}
@media (min-width: 641px) {
  .env-zone { padding-top: 44px; padding-bottom: 32px; }
}
</style>