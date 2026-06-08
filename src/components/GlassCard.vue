<script setup>
defineProps({
  /**
   * Visual variant of the card
   * 'default' | 'rose' | 'violet' | 'sky' | 'amber'
   */
  variant: {
    type: String,
    default: 'default'
  },
  /**
   * Whether the card has a hover lift effect
   */
  hoverable: {
    type: Boolean,
    default: false
  },
  /**
   * Whether to show corner accent marks
   */
  corners: {
    type: Boolean,
    default: true
  },
  /**
   * Whether to animate the shimmer sweep on mount
   */
  shimmer: {
    type: Boolean,
    default: true
  }
})
</script>

<template>
  <div
    class="glass-card"
    :class="[
      `glass-card--${variant}`,
      hoverable && 'glass-card--hoverable',
      shimmer  && 'glass-card--shimmer'
    ]"
  >
    <!-- Animated border gradient ring -->
    <div class="glass-card__ring" aria-hidden="true" />

    <!-- Inner top-light reflection -->
    <div class="glass-card__top-light" aria-hidden="true" />

    <!-- Iridescent surface shimmer (sweeps once on load) -->
    <div class="glass-card__sweep" aria-hidden="true" />

    <!-- Radial inner glow -->
    <div class="glass-card__glow" aria-hidden="true" />

    <!-- Corner accents -->
    <template v-if="corners">
      <span class="glass-card__corner glass-card__corner--tl" aria-hidden="true" />
      <span class="glass-card__corner glass-card__corner--tr" aria-hidden="true" />
      <span class="glass-card__corner glass-card__corner--bl" aria-hidden="true" />
      <span class="glass-card__corner glass-card__corner--br" aria-hidden="true" />
    </template>

    <!-- Slot content -->
    <div class="glass-card__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
/* ─────────────────────────────────────────
   CSS Custom Properties
───────────────────────────────────────── */
.glass-card {
  /* Palette tokens – overridden per variant */
  --gc-accent-a:   255, 182, 193;   /* petal pink  */
  --gc-accent-b:   192, 132, 252;   /* soft violet */
  --gc-glow-rgb:   244, 114, 182;
  --gc-corner-col: rgba(255,255,255,0.55);
  --gc-corner-px:  14px;
  --gc-corner-w:   1.5px;
  --gc-radius:     24px;
  --gc-pad:        28px;

  /* Structure */
  position: relative;
  border-radius: var(--gc-radius);
  padding: var(--gc-pad);
  isolation: isolate;
  overflow: hidden;

  /* Base glass surface */
  background:
    linear-gradient(
      135deg,
      rgba(255,255,255,0.11) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(255,255,255,0.08) 100%
    );
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);

  /* Depth shadow stack */
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.10),       /* hairline outer */
    0 1px 0  0   rgba(255,255,255,0.18) inset, /* top inner light */
    0 -1px 0 0   rgba(0,0,0,0.12) inset,    /* bottom inner dark */
    0 8px  24px  rgba(0,0,0,0.30),
    0 24px 64px  rgba(0,0,0,0.22),
    0 2px  6px   rgba(0,0,0,0.18);

  transition:
    transform   0.45s cubic-bezier(.34,1.56,.64,1),
    box-shadow  0.4s  ease;
}

/* ─────────────────────────────────────────
   Animated border ring
   A conic-gradient that slowly rotates
───────────────────────────────────────── */
.glass-card__ring {
  position: absolute; inset: -1px;
  border-radius: calc(var(--gc-radius) + 1px);
  padding: 1px;
  background: conic-gradient(
    from 0deg,
    rgba(var(--gc-accent-a), 0)   0deg,
    rgba(var(--gc-accent-a), 0.6) 60deg,
    rgba(var(--gc-accent-b), 0.4) 120deg,
    rgba(255,255,255,0.15)         180deg,
    rgba(var(--gc-accent-b), 0.3) 240deg,
    rgba(var(--gc-accent-a), 0.5) 300deg,
    rgba(var(--gc-accent-a), 0)   360deg
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: ring-spin 9s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes ring-spin {
  to { --ring-angle: 360deg; transform: rotate(360deg); }
}

/* ─────────────────────────────────────────
   Top-edge light bar  (inner)
───────────────────────────────────────── */
.glass-card__top-light {
  position: absolute; top: 0; left: 8%; right: 8%; height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255,255,255,0.55) 30%,
    rgba(255,255,255,0.7)  50%,
    rgba(255,255,255,0.55) 70%,
    transparent
  );
  border-radius: 0 0 2px 2px;
  pointer-events: none; z-index: 1;
  animation: top-light-pulse 5s ease-in-out infinite alternate;
}
@keyframes top-light-pulse {
  0%   { opacity: 0.6; }
  100% { opacity: 1; }
}

/* ─────────────────────────────────────────
   Shimmer sweep (once on load)
───────────────────────────────────────── */
.glass-card__sweep {
  position: absolute; inset: 0;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255,255,255,0.13) 40%,
    rgba(255,255,255,0.22) 50%,
    rgba(255,255,255,0.13) 60%,
    transparent 80%
  );
  transform: translateX(-120%);
  pointer-events: none; z-index: 2;
  border-radius: inherit;
}
.glass-card--shimmer .glass-card__sweep {
  animation: sweep-once 1.4s 0.3s cubic-bezier(.4,0,.2,1) both;
}
@keyframes sweep-once {
  from { transform: translateX(-120%); }
  to   { transform: translateX(120%); }
}

/* ─────────────────────────────────────────
   Radial inner glow
───────────────────────────────────────── */
.glass-card__glow {
  position: absolute; inset: 0; border-radius: inherit;
  background: radial-gradient(
    ellipse 70% 50% at 50% 0%,
    rgba(var(--gc-glow-rgb), 0.08) 0%,
    transparent 70%
  );
  pointer-events: none; z-index: 0;
  transition: opacity 0.4s ease;
}

/* ─────────────────────────────────────────
   Corner accents
───────────────────────────────────────── */
.glass-card__corner {
  position: absolute; width: var(--gc-corner-px); height: var(--gc-corner-px);
  pointer-events: none; z-index: 3;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
/* TL */
.glass-card__corner--tl {
  top: 10px; left: 10px;
  border-top:  var(--gc-corner-w) solid var(--gc-corner-col);
  border-left: var(--gc-corner-w) solid var(--gc-corner-col);
  border-radius: 3px 0 0 0;
}
/* TR */
.glass-card__corner--tr {
  top: 10px; right: 10px;
  border-top:   var(--gc-corner-w) solid var(--gc-corner-col);
  border-right: var(--gc-corner-w) solid var(--gc-corner-col);
  border-radius: 0 3px 0 0;
}
/* BL */
.glass-card__corner--bl {
  bottom: 10px; left: 10px;
  border-bottom: var(--gc-corner-w) solid var(--gc-corner-col);
  border-left:   var(--gc-corner-w) solid var(--gc-corner-col);
  border-radius: 0 0 0 3px;
}
/* BR */
.glass-card__corner--br {
  bottom: 10px; right: 10px;
  border-bottom: var(--gc-corner-w) solid var(--gc-corner-col);
  border-right:  var(--gc-corner-w) solid var(--gc-corner-col);
  border-radius: 0 0 3px 0;
}

/* ─────────────────────────────────────────
   Slot content layer
───────────────────────────────────────── */
.glass-card__content {
  position: relative; z-index: 4;
}

/* ─────────────────────────────────────────
   Hoverable modifier
───────────────────────────────────────── */
.glass-card--hoverable:hover {
  transform: translateY(-6px) scale(1.015);
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.14),
    0 1px 0 0   rgba(255,255,255,0.22) inset,
    0 -1px 0 0  rgba(0,0,0,0.12) inset,
    0 16px 40px rgba(0,0,0,0.36),
    0 32px 80px rgba(0,0,0,0.26),
    0 0 48px   rgba(var(--gc-glow-rgb), 0.18);
}
.glass-card--hoverable:hover .glass-card__glow {
  opacity: 2;
}
.glass-card--hoverable:hover .glass-card__corner {
  opacity: 1;
  --gc-corner-col: rgba(255,255,255,0.85);
}

/* hover re-triggers sweep */
.glass-card--hoverable:hover .glass-card__sweep {
  animation: sweep-once 0.8s cubic-bezier(.4,0,.2,1) both;
}

/* ─────────────────────────────────────────
   Variant: rose
───────────────────────────────────────── */
.glass-card--rose {
  --gc-accent-a:  255, 120, 150;
  --gc-accent-b:  255, 180, 180;
  --gc-glow-rgb:  255, 100, 130;
  background:
    linear-gradient(
      135deg,
      rgba(255,100,130,0.10) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(255,180,180,0.07) 100%
    );
}

/* ─────────────────────────────────────────
   Variant: violet
───────────────────────────────────────── */
.glass-card--violet {
  --gc-accent-a:  192, 132, 252;
  --gc-accent-b:  139, 92,  246;
  --gc-glow-rgb:  167, 107, 255;
  background:
    linear-gradient(
      135deg,
      rgba(167,107,255,0.10) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(192,132,252,0.07) 100%
    );
}

/* ─────────────────────────────────────────
   Variant: sky
───────────────────────────────────────── */
.glass-card--sky {
  --gc-accent-a:  125, 211, 252;
  --gc-accent-b:  56,  189, 248;
  --gc-glow-rgb:  56,  189, 248;
  background:
    linear-gradient(
      135deg,
      rgba(56,189,248,0.10) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(125,211,252,0.07) 100%
    );
}

/* ─────────────────────────────────────────
   Variant: amber
───────────────────────────────────────── */
.glass-card--amber {
  --gc-accent-a:  251, 191, 36;
  --gc-accent-b:  245, 158, 11;
  --gc-glow-rgb:  251, 191, 36;
  background:
    linear-gradient(
      135deg,
      rgba(251,191,36,0.09) 0%,
      rgba(255,255,255,0.04) 50%,
      rgba(245,158,11,0.06) 100%
    );
}

/* ─────────────────────────────────────────
   Responsive padding
───────────────────────────────────────── */
@media (max-width: 480px) {
  .glass-card {
    --gc-pad:    20px;
    --gc-radius: 18px;
  }
}
</style>