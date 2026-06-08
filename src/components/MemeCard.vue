<template>
  <div class="meme-wrap">
    <div v-if="meme.image" class="meme-img-box">
      <img :src="meme.image" :alt="meme.caption" class="meme-img" />
      <div class="meme-overlay" />
    </div>

    <div v-else class="meme-placeholder">
      <span style="font-size:3rem">🥺</span>
    </div>

    <div class="meme-caption-box">
      <p class="meme-caption-text">{{ meme.caption }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  meme: { type: Object, required: true }
})
</script>

<style scoped>
.meme-wrap {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 22px;
  overflow: hidden;

  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  box-shadow:
    inset 0 0 0 1px rgba(255,255,255,0.05),
    0 20px 60px rgba(0,0,0,0.5),
    0 0 50px rgba(236,72,153,0.08);
}

.meme-img-box {
  position: relative;
  height: 200px;
  overflow: hidden;
}

@media (min-width: 400px) {
  .meme-img-box {
    height: 224px;
  }
}

.meme-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;

  transition: transform 0.65s ease;
}

.meme-wrap:hover .meme-img {
  transform: scale(1.05);
}

.meme-overlay {
  position: absolute;
  inset: 0;

  background: linear-gradient(
    to bottom,
    transparent 35%,
    rgba(0,0,0,0.55) 100%
  );

  pointer-events: none;
}

.meme-placeholder {
  height: 130px;

  background: linear-gradient(
    135deg,
    rgba(236,72,153,0.12),
    rgba(139,92,246,0.14)
  );

  display: flex;
  align-items: center;
  justify-content: center;
}

.meme-caption-box {
  padding: 1.1rem 1.4rem;

  border-top: 1px solid rgba(255,255,255,0.08);

  text-align: center;

  background: rgba(255,255,255,0.92);
}

.meme-caption-text {
  font-family: 'DM Sans', sans-serif;

  font-size: 0.98rem;
  line-height: 1.7;

  color: #3b1f2b;

  font-weight: 500;

  font-style: italic;
  letter-spacing: 0.01em;

  text-shadow: none;
}
</style>