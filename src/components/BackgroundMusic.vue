<template>
  <div class="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-1">
    <span class="text-xs text-white rounded-full px-2 py-0.5 shadow" style="background:#B1C97A80">
      {{ isPlaying ? '♪ 播放中' : '背景音樂' }}
    </span>
    <button
      @click="togglePlay"
      class="w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
      :class="isPlaying ? 'ring-2 ring-offset-2' : ''"
      style="background: #B1C97A; ring-color: #B1C97A"
      :title="isPlaying ? '暫停音樂' : '播放音樂'"
    >
      <MusicalNoteIcon v-if="!isPlaying" class="w-6 h-6 text-white" />
      <PauseIcon v-else class="w-6 h-6 text-white" />
    </button>
  </div>

  <audio ref="audio" loop preload="none" :src="musicSrc" @play="isPlaying = true" @pause="isPlaying = false" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { MusicalNoteIcon, PauseIcon } from '@heroicons/vue/24/outline'
import musicSrc from '@/assets/music/Japanese R&B.mp3'

const isPlaying = ref(false)
const audio = ref(null)
let resumeAfterVideo = false

function togglePlay() {
  if (!audio.value) return
  resumeAfterVideo = false // 手動操作後以使用者的選擇為準
  if (isPlaying.value) {
    audio.value.pause()
  } else {
    // 載入途中被暫停時 play() 會被中止，屬正常情況
    audio.value.play().catch(() => {})
  }
}

// 播放影片時自動暫停背景音樂，播完後恢復（只有原本在播放才恢復）
// 媒體事件不會冒泡，需用 capture 監聽
function onVideoPlay(e) {
  if (!(e.target instanceof HTMLVideoElement) || !audio.value || audio.value.paused) return
  resumeAfterVideo = true
  audio.value.pause()
}

function onVideoEnded(e) {
  if (!(e.target instanceof HTMLVideoElement) || !resumeAfterVideo) return
  resumeAfterVideo = false
  audio.value?.play().catch(() => {})
}

onMounted(() => {
  document.addEventListener('play', onVideoPlay, true)
  document.addEventListener('ended', onVideoEnded, true)
})
onUnmounted(() => {
  document.removeEventListener('play', onVideoPlay, true)
  document.removeEventListener('ended', onVideoEnded, true)
})
</script>
