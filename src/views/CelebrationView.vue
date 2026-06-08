<script setup>
import { onMounted } from 'vue'
import confetti from 'canvas-confetti'

const emit = defineEmits(['next'])

onMounted(() => {
  const end = Date.now() + 3000
  // Updated colors to warm, romantic tones that pop against the cream background
  const colors = ['#be185d', '#e11d48', '#f43f5e', '#fb7185', '#d6c9f0']
  ;(function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors })
    confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
  setTimeout(() => emit('next'), 4000)
})
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#fdfaf6]">
    <div class="space-y-6">
      <div class="text-8xl animate-bounce">🎉</div>
      
      <h1 class="font-display text-5xl md:text-7xl font-bold text-[#211915] tracking-tight">
        AYYY WAITTTT LEGITTTT?? SUREEE NA YAN? KAY 
      </h1>
      
      <p class="text-[#756a63] text-xl font-medium">bawal na bawion.</p>
    </div>
  </div>
</template>