<template>
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <div
      v-for="heart in hearts"
      :key="heart.id"
      class="absolute text-2xl animate-float"
      :style="{
        left: heart.x + '%',
        top: heart.y + '%',
        animationDelay: heart.delay + 's',
        animationDuration: heart.duration + 's',
        opacity: heart.opacity,
        fontSize: heart.size + 'px'
      }">
      {{ heart.emoji }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const emojis = ['❤️', '💖', '💕', '💗', '💝', '✨', '🌸']
const hearts = ref(Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 4 + Math.random() * 4,
  opacity: 0.15 + Math.random() * 0.25,
  size: 14 + Math.random() * 18,
  emoji: emojis[Math.floor(Math.random() * emojis.length)]
})))
</script>