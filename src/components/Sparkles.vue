<template>
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <div
      v-for="s in sparkles"
      :key="s.id"
      class="absolute rounded-full animate-sparkle"
      :style="{
        left: s.x + '%',
        top: s.y + '%',
        width: s.size + 'px',
        height: s.size + 'px',
        background: s.color,
        animationDelay: s.delay + 's',
        animationDuration: s.duration + 's',
      }" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
const colors = [
  'rgba(236,72,153,0.6)',
  'rgba(167,139,250,0.6)',
  'rgba(251,191,36,0.5)',
  'rgba(255,255,255,0.4)'
]
const sparkles = ref(Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 4,
  duration: 1.5 + Math.random() * 2,
  color: colors[Math.floor(Math.random() * colors.length)]
})))
</script>