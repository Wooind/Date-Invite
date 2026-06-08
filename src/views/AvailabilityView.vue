<script setup>
import { ref, reactive, onMounted } from 'vue'
import { dateStore } from '../store/useDate.js'

const emit = defineEmits(['next'])

// Local reactive form state — avoids any reactivity issues with store bindings
const form = reactive({
  date:  dateStore.selectedDate  || '',
  time:  dateStore.selectedTime  || '',
  notes: dateStore.notes         || '',
})

// Sync local → store on every change
function syncDate()  { dateStore.selectedDate = form.date }
function syncTime()  { dateStore.selectedTime = form.time }
function syncNotes() { dateStore.notes        = form.notes }

const focused  = ref(null)
const pageIn   = ref(false)

onMounted(() => setTimeout(() => { pageIn.value = true }, 60))
</script>

<template>
  <div class="sched-root" :class="{ 'sched-root--in': pageIn }">

    <!-- ░░ BACKGROUND ░░ -->
    <div class="bg" aria-hidden="true">
      <div class="bg-orb o1"/><div class="bg-orb o2"/>
      <div class="bg-orb o3"/>
      <div class="bg-grain"/>
      <div class="bg-grid"/>
      <!-- floating glyphs -->
      <span class="glyph gl1">✦</span>
      <span class="glyph gl2">🌸</span>
      <span class="glyph gl3">✧</span>
      <span class="glyph gl4">💫</span>
      <span class="glyph gl5">✦</span>
    </div>

    <!-- ░░ SCROLL BODY ░░ -->
    <div class="sched-body">

      <!-- HEADER -->
      <header class="sched-header">
        <div class="sched-chip">
          <span class="chip-dot"/>
          planning mode
        </div>
        <h2 class="sched-title">
          When are you free?
          <span class="title-icon">📅</span>
        </h2>
        <p class="sched-sub">No pressure whenever works for you</p>
      </header>

      <!-- ── TIMELINE / FORM CARD ──────────────── -->
      <div class="form-shell">

        <!-- card shine -->
        <div class="shell-shine" aria-hidden="true"/>

        <!-- decorative left accent bar -->
        <div class="shell-bar" aria-hidden="true"/>

        <!-- DATE ROW -->
        <div
          class="field"
          :class="{ 'field--on': focused === 'date', 'field--filled': form.date }"
        >
          <div class="field-meta">
            <div class="field-icon-box">
              <span class="field-icon">🗓️</span>
            </div>
            <div class="field-labels">
              <label class="field-lbl" for="f-date">Pick a date</label>
              <span class="field-status">{{ form.date || 'not set yet' }}</span>
            </div>
          </div>
          <div class="field-control">
            <input
              id="f-date"
              type="date"
              v-model="form.date"
              @input="syncDate"
              @focus="focused = 'date'"
              @blur="focused = null"
              class="f-input"
            />
            <div class="f-bar"/>
          </div>
        </div>

        <div class="field-sep"/>

        <!-- TIME ROW -->
        <div
          class="field"
          :class="{ 'field--on': focused === 'time', 'field--filled': form.time }"
        >
          <div class="field-meta">
            <div class="field-icon-box">
              <span class="field-icon">🕐</span>
            </div>
            <div class="field-labels">
              <label class="field-lbl" for="f-time">What time works?</label>
              <span class="field-status">{{ form.time || 'not set yet' }}</span>
            </div>
          </div>
          <div class="field-control">
            <input
              id="f-time"
              type="time"
              v-model="form.time"
              @input="syncTime"
              @focus="focused = 'time'"
              @blur="focused = null"
              class="f-input"
            />
            <div class="f-bar"/>
          </div>
        </div>

        <div class="field-sep"/>

        <!-- NOTES ROW -->
        <div
          class="field field--notes"
          :class="{ 'field--on': focused === 'notes', 'field--filled': form.notes }"
        >
          <div class="field-meta">
            <div class="field-icon-box">
              <span class="field-icon">📝</span>
            </div>
            <div class="field-labels">
              <label class="field-lbl" for="f-notes">
                Any notes?
                <span class="field-opt">(optional)</span>
              </label>
              <span class="field-status">{{ form.notes ? 'added ✓' : 'nothing yet' }}</span>
            </div>
          </div>
          <div class="field-control">
            <textarea
              id="f-notes"
              v-model="form.notes"
              @input="syncNotes"
              @focus="focused = 'notes'"
              @blur="focused = null"
              class="f-input f-textarea"
              rows="3"
              placeholder="e.g. I'm free after 5pm on weekends..."
            />
            <div class="f-bar"/>
          </div>
        </div>

      </div><!-- /form-shell -->

      <!-- SUMMARY PILLS (shows filled values at a glance) -->
      <div class="summary-row">
        <div class="sum-pill" :class="{ 'sum-pill--set': form.date }">
          <span class="sum-icon">🗓️</span>
          <span>{{ form.date || 'Date TBD' }}</span>
        </div>
        <div class="sum-pill" :class="{ 'sum-pill--set': form.time }">
          <span class="sum-icon">🕐</span>
          <span>{{ form.time || 'Time TBD' }}</span>
        </div>
        <div class="sum-pill sum-pill--note" :class="{ 'sum-pill--set': form.notes }">
          <span class="sum-icon">📝</span>
          <span>{{ form.notes ? 'Notes added' : 'No notes' }}</span>
        </div>
      </div>

      <!-- CTA -->
      <div class="sched-cta">
        <button class="cta-btn" @click="emit('next')">
          <span class="cta-inner">
            <span>Almost done</span>
            <span class="cta-petal">🌸</span>
          </span>
          <span class="cta-glow" aria-hidden="true"/>
        </button>
        <p class="cta-hint">one more step </p>
      </div>

    </div><!-- /sched-body -->
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font: inherit; border: none; cursor: pointer; outline: none; }

/* ── ROOT ───────────────────────────── */
.sched-root {
  --rose:     #e91e8c;
  --rose-d:   #d81b60;
  --peach:    #ff8a65;
  --gold:     #b8860b;
  --green:    #10b981;
  
  --text-main:   #2d242e; /* Deep charcoal plum for perfect readability */
  --text-muted:  #786b7a; /* Warm grey for secondary text */
  --bg-card:     rgba(255, 255, 255, 0.7);

  position: relative;
  min-height: 100svh; width: 100%;
  overflow-x: hidden;
  
  /* Cream and White gradients */
  background:
    radial-gradient(ellipse 120% 70% at 12% 5%,  #ffffff 0%, transparent 52%),
    radial-gradient(ellipse 90%  60% at 90% 98%, #fdfbf7 0%, transparent 50%),
    radial-gradient(ellipse 70%  50% at 50% 50%, #faf6f0 0%, transparent 65%),
    #f4efe6;
  
  font-family: 'Outfit', sans-serif;
  opacity: 0;
  transition: opacity .65s ease;
}
.sched-root--in { opacity: 1; }

/* ── BACKGROUND ─────────────────────── */
.bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }

.bg-orb {
  position: absolute; border-radius: 50%;
  filter: blur(95px);
  animation: orbDrift 22s ease-in-out infinite alternate;
}
/* Soft rose ivory */
.o1 {
  width: min(560px,85vw); height: min(560px,85vw);
  background: radial-gradient(circle, rgba(255, 220, 230, 0.6), transparent 65%);
  top: -15%; left: -12%; animation-duration: 26s;
}
/* Pale peach */
.o2 {
  width: min(420px,70vw); height: min(420px,70vw);
  background: radial-gradient(circle, rgba(255, 235, 220, 0.5), transparent 65%);
  bottom: 5%; right: -8%; animation-duration: 20s; animation-delay: -8s;
}
/* Warm cream */
.o3 {
  width: min(260px,50vw); height: min(260px,50vw);
  background: radial-gradient(circle, rgba(255, 248, 230, 0.8), transparent 65%);
  top: 40%; left: 32%; animation-duration: 15s; animation-delay: -12s;
}
@keyframes orbDrift {
  from { transform: translate(0,0) scale(1); }
  to   { transform: translate(28px,40px) scale(1.09); }
}

.bg-grain {
  position: absolute; inset: 0; opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
}
/* Faint dark grid for light theme */
.bg-grid {
  position: absolute; inset: 0; opacity: 0.035;
  background-image:
    linear-gradient(rgba(0,0,0,1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%);
}

/* floating glyphs - Adjusted colors for light theme */
.glyph {
  position: absolute; pointer-events: none;
  animation: glyphFloat 7s ease-in-out infinite;
}
.gl1 { top:7%;  left:5%;  font-size:18px; color:rgba(0,0,0,0.1); animation-delay:0s; animation-duration:9s; }
.gl2 { top:20%; right:7%; font-size:20px; color:rgba(233,30,140,0.3);  animation-delay:1.3s; animation-duration:6.5s; }
.gl3 { top:62%; left:4%;  font-size:14px; color:rgba(0,0,0,0.08); animation-delay:2.6s; animation-duration:8s; }
.gl4 { bottom:24%; right:5%; font-size:18px; color:rgba(201,168,76,0.25); animation-delay:3.2s; animation-duration:7.5s; }
.gl5 { bottom:11%; left:48%; font-size:14px; color:rgba(0,0,0,0.1); animation-delay:1.9s; animation-duration:10s; }
@keyframes glyphFloat {
  0%,100% { transform: translateY(0) rotate(0deg); opacity:.7; }
  50%     { transform: translateY(-14px) rotate(12deg); opacity:1; }
}

/* ── SCROLL BODY ────────────────────── */
.sched-body {
  position: relative; z-index: 2;
  max-width: 600px; /* Increased for better PC viewing */
  margin: 0 auto;
  min-height: 100svh;
  padding: clamp(48px,8vw,80px) clamp(20px,6vw,36px) clamp(72px,10vw,96px);
  display: flex; flex-direction: column; align-items: center;
  gap: clamp(28px,5vw,40px);
}

/* ── HEADER ─────────────────────────── */
.sched-header {
  text-align: center; width: 100%;
  animation: rUp .75s cubic-bezier(.16,1,.3,1) both;
}
.sched-chip {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
  color: #9c6c19; /* Rich dark gold */
  background: rgba(230, 190, 100, 0.15);
  border: 1px solid rgba(230, 190, 100, 0.4);
  padding: 6px 16px; border-radius: 100px;
  margin-bottom: 20px; font-weight: 600;
}
.chip-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #cba043;
  animation: dotPulse 2s ease-in-out infinite;
}
@keyframes dotPulse {
  0%,100% { opacity:.5; transform: scale(.8); }
  50%     { opacity:1;  transform: scale(1.45); }
}

.sched-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem,6.5vw,3.5rem);
  font-weight: 700; color: var(--text-main); line-height: 1.1;
  margin-bottom: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-wrap: wrap; gap: 10px;
}
.title-icon {
  font-size: clamp(1.6rem,4.5vw,2.4rem); display: inline-block;
  animation: iconBob 3.2s ease-in-out infinite;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
}
@keyframes iconBob {
  0%,100% { transform: rotate(-5deg) scale(1); }
  50%     { transform: rotate(6deg) scale(1.14); }
}
.sched-sub {
  font-family: 'Playfair Display', serif;
  font-style: italic; font-size: clamp(1.05rem,2.4vw,1.2rem);
  color: var(--text-muted);
}

/* ── FORM SHELL (FROSTED WHITE GLASS) ── */
.form-shell {
  width: 100%; position: relative;
  background: linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 100%);
  backdrop-filter: blur(28px) saturate(120%);
  -webkit-backdrop-filter: blur(28px) saturate(120%);
  border: 1px solid rgba(255,255,255,1);
  border-radius: 24px;
  overflow: hidden;
  box-shadow:
    0 1px 0 rgba(255,255,255,0.8) inset,
    0 20px 40px rgba(0,0,0,0.04),
    0 8px 16px rgba(0,0,0,0.02),
    0 0 60px rgba(255, 200, 220, 0.3);
  animation: rUp .75s .1s cubic-bezier(.16,1,.3,1) both;
}

/* top shimmer line */
.shell-shine {
  position: absolute; top: 0; left: 8%; right: 8%; height: 1.5px; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,1), transparent);
}

/* left accent bar - Soft warm sunset gradient */
.shell-bar {
  position: absolute; top: 0; left: 0; bottom: 0; width: 4px; pointer-events: none;
  background: linear-gradient(180deg, transparent, #ff9a9e 30%, #fecfef 70%, transparent);
  border-radius: 0 3px 3px 0;
}

/* ── FIELD ──────────────────────────── */
.field {
  padding: clamp(20px,4vw,28px) clamp(24px,5vw,36px);
  transition: background .3s ease;
}
.field--on {
  background: rgba(255, 245, 248, 0.6); /* Soft pink highlight */
}

.field-sep {
  height: 1px; margin: 0 clamp(24px,5vw,36px);
  background: linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent);
}

/* meta row (icon + labels) */
.field-meta {
  display: flex; align-items: center; gap: 14px;
  margin-bottom: 12px;
}
.field-icon-box {
  width: 42px; height: 42px; border-radius: 12px; flex-shrink: 0;
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.04);
  box-shadow: 0 4px 10px rgba(0,0,0,0.03);
  display: flex; align-items: center; justify-content: center;
  transition: all .3s cubic-bezier(.34,1.56,.64,1);
}
.field--on .field-icon-box,
.field--filled .field-icon-box {
  background: #fff0f5;
  border-color: #ffcce0;
  transform: scale(1.08) rotate(-5deg);
  box-shadow: 0 6px 14px rgba(233,30,140,0.1);
}
.field-icon { font-size: 1.15rem; display: block; }

.field-labels {
  display: flex; flex-direction: column; gap: 2px;
}
.field-lbl {
  font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--text-muted); font-weight: 600; cursor: pointer;
  transition: color .3s ease;
}
.field-opt {
  font-size: 10px; color: rgba(0,0,0,0.3);
  text-transform: none; font-style: italic; letter-spacing: 0.05em;
  margin-left: 4px; font-weight: 400;
}
.field--on .field-lbl { color: var(--rose-d); }
.field--filled:not(.field--on) .field-lbl { color: var(--text-main); }

.field-status {
  font-size: 11px; color: rgba(0,0,0,0.4);
  letter-spacing: 0.03em; font-style: italic;
  transition: color .3s ease;
}
.field--filled .field-status { color: var(--green); font-weight: 500; }

/* input wrapper */
.field-control { position: relative; }

.f-input {
  width: 100%;
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 14px;
  padding: 14px 18px;
  color: var(--text-main);
  font-family: 'Outfit', sans-serif;
  font-size: clamp(0.95rem,2.4vw,1.05rem);
  font-weight: 500; outline: none;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.01);
  transition: all .3s ease;
  -webkit-appearance: none; appearance: none;
}
.f-input::placeholder { color: rgba(0,0,0,0.25); font-weight: 400; }
.f-input::-webkit-calendar-picker-indicator { cursor: pointer; opacity: 0.5; transition: opacity .2s; }
.f-input::-webkit-calendar-picker-indicator:hover { opacity: 0.8; }
.f-input:focus {
  border-color: #ff9a9e;
  background: #fffdfd;
  box-shadow: 0 0 0 4px rgba(255, 154, 158, 0.15);
}
.f-textarea { resize: none; line-height: 1.6; }

/* focus underbar - updated for light mode */
.f-bar {
  position: absolute; bottom: -1px; left: 10%; right: 10%; height: 2px;
  background: linear-gradient(90deg, transparent, #ff9a9e, transparent);
  transform: scaleX(0); transform-origin: center;
  transition: transform .4s cubic-bezier(.34,1.56,.64,1);
  pointer-events: none;
}
.field--on .f-bar { transform: scaleX(1); }

/* ── SUMMARY PILLS ──────────────────── */
.summary-row {
  display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;
  width: 100%;
  animation: rUp .75s .22s cubic-bezier(.16,1,.3,1) both;
}
.sum-pill {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 16px; border-radius: 100px;
  font-size: clamp(0.8rem,2vw,0.9rem); font-weight: 500;
  color: rgba(0,0,0,0.4);
  background: rgba(255,255,255,0.4);
  border: 1px solid rgba(0,0,0,0.05);
  box-shadow: 0 2px 6px rgba(0,0,0,0.02);
  transition: all .3s ease;
  white-space: nowrap;
}
.sum-pill--set {
  color: var(--rose-d);
  background: #ffffff;
  border-color: #ffcce0;
  box-shadow: 0 4px 12px rgba(233,30,140,0.08);
}
.sum-icon { font-size: 0.9rem; }

/* ── CTA ────────────────────────────── */
.sched-cta {
  display: flex; flex-direction: column; align-items: center; gap: 14px;
  animation: rUp .75s .28s cubic-bezier(.16,1,.3,1) both;
}

.cta-btn {
  position: relative; overflow: hidden;
  border-radius: 100px; padding: 0;
  -webkit-tap-highlight-color: transparent;
  box-shadow: 0 8px 25px rgba(255, 138, 101, 0.3);
  transition: transform .38s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease;
}
.cta-btn:hover {
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 14px 35px rgba(255, 138, 101, 0.45);
}
.cta-btn:active { transform: scale(.97); }

.cta-inner {
  display: flex; align-items: center; gap: 10px;
  padding: clamp(16px,3.5vw,20px) clamp(40px,8vw,64px);
  /* Elegant Sunset Gradient */
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fbc2eb 100%);
  font-size: clamp(1rem,2.5vw,1.15rem);
  font-weight: 600; color: #2d1b2e; /* Dark plum for contrast against pink */
  letter-spacing: 0.03em;
  position: relative; z-index: 1;
  border-radius: 100px;
}
.cta-petal {
  font-size: 1.25em; display: inline-block;
  animation: petalSway 4s ease-in-out infinite;
}
@keyframes petalSway {
  0%,100% { transform: rotate(-10deg) scale(1); }
  50%     { transform: rotate(10deg) scale(1.2); }
}
.cta-glow {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(135deg, rgba(255,255,255,0.5), transparent 60%);
}

.cta-hint {
  font-family: 'Playfair Display', serif;
  font-style: italic; font-size: 0.95rem;
  color: var(--text-muted); letter-spacing: 0.03em;
}

/* ── SHARED ─────────────────────────── */
@keyframes rUp {
  from { opacity: 0; transform: translateY(26px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── RESPONSIVE ─────────────────────── */
@media (max-width: 420px) {
  .field { padding: 18px 20px; }
  .field-sep { margin: 0 20px; }
  .sched-title { font-size: 2.1rem; }
  .summary-row { gap: 8px; }
  .sum-pill { padding: 6px 12px; font-size: 0.75rem; }
}

/* PC Optimization / Larger Screens */
@media (min-width: 768px) {
  .sched-body {
    padding-top: clamp(60px, 10vw, 100px);
  }
}
</style>