<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

const offline = ref(!navigator.onLine)

function isOffline() {
  offline.value = !navigator.onLine
}
onMounted(() => {
  window.addEventListener('online', isOffline)
  window.addEventListener('offline', isOffline)
})

onUnmounted(() => {
  window.removeEventListener('online', isOffline)
  window.removeEventListener('offline', isOffline)
})

watch(isOffline(), (offline) => {
  console.log('Online-status ändrades:', offline)
})
</script>

<template>
  <div v-if="offline">
    <p>Du är för närvarande offline. Innehållet på sidan är cachat</p>
  </div>
</template>

<style scoped>
div {
  position: absolute;
  bottom: 2rem;
  width: 80%;
  margin: 10px auto;
  background-color: lightpink;
  padding: 1rem;
}
</style>
