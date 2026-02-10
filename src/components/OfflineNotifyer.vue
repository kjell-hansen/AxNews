<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { getLastSync } from '@/core/syncState.js'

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

watch(offline, (o) => {
  //  console.log('Online-status ändrades:', o)
})
</script>

<template>
  <div v-if="offline">
    <p>
      Du är för närvarande offline.<br />
      Innehållet på sidan uppdaterades senast {{ new Date(getLastSync()).toLocaleString() }}
    </p>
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
