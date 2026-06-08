<script setup>
import { ref } from 'vue'
import IntroView from './views/IntroView.vue'
import QuestionView from './views/QuestionView.vue'
import CelebrationView from './views/CelebrationView.vue'
import ThankYouView from './views/ThankYouView.vue'
import DateTypeView from './views/DateTypeView.vue'
import AvailabilityView from './views/AvailabilityView.vue'
import FinalView from './views/FinalView.vue'

const page = ref('intro')
const pages = ['intro','question','celebrate','thankyou','datetype','availability','final']

function next() {
  const i = pages.indexOf(page.value)
  if (i < pages.length - 1) page.value = pages[i + 1]
}
</script>

<template>
  <div class="min-h-screen" style="background: linear-gradient(135deg, #0f0518 0%, #1a0533 40%, #0d1b3e 100%)">

    <!-- Ambient background blobs -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
           style="background: radial-gradient(circle, #ec4899, transparent)"/>
      <div class="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl"
           style="background: radial-gradient(circle, #8b5cf6, transparent)"/>
    </div>

    <Transition name="page" mode="out-in">
      <component :is="{
        intro: IntroView, question: QuestionView, celebrate: CelebrationView,
        thankyou: ThankYouView, datetype: DateTypeView, availability: AvailabilityView,
        final: FinalView
      }[page]" @next="next" @yes="next" />
    </Transition>

  </div>
</template>

<style>
.page-enter-active, .page-leave-active { transition: all 0.5s ease; }
.page-enter-from { opacity: 0; transform: translateY(20px); }
.page-leave-to   { opacity: 0; transform: translateY(-20px); }
</style>