<script setup>
import { useNewsStore } from '@/stores/newsStore.js'
import { storeToRefs } from 'pinia'
import { onMounted, onUnmounted, ref } from 'vue'
import NewsItem from '@/components/NewsItem.vue'
import OfflineNotifyer from '@/components/OfflineNotifyer.vue'
import { setLastVisitNow } from '@/core/visitState.js'
import { updateBadge } from '@/core/badgeService.js'
import { getLastSync } from '@/core/syncState.js'
import icon from '@/assets/icons/app-icon-image.png'

const newsStore = useNewsStore()
const { allNews } = storeToRefs(newsStore)
const lastUpdatedText = ref('')
let timer
const showSkeleton = ref(true)
const MIN_SKELETON_TIME = 0 // 5000
const fakeNews = [
  {
    id: 'skeleton-1',
    title: '[Header]',
    image: icon,
    excerpt: 'Message text, '.repeat(10),
    isSkeleton: true,
  },
  {
    id: 'skeleton-2',
    title: '[Header]',
    image: icon,
    excerpt: 'Message text, '.repeat(10),
    isSkeleton: true,
  },
  {
    id: 'skeleton-3',
    title: '[Header]',
    image: icon,
    excerpt: 'Message text, '.repeat(10),
    isSkeleton: true,
  },
]

function startSkeletonTimer() {
  return new Promise((resolve) => {
    setTimeout(resolve, MIN_SKELETON_TIME)
  })
}

onMounted(async () => {
  let skeletonTimer = startSkeletonTimer()

  await Promise.all([newsStore.init(), skeletonTimer, newsStore.fetchNews(), updateBadge()])
  setLastVisitNow()
  updateLastUpdatedText()
  timer = setInterval(updateLastUpdatedText, 60_000)
  showSkeleton.value = false
})
onUnmounted(() => clearInterval(timer))

function updateLastUpdatedText() {
  let ts = getLastSync()
  if (!ts) {
    lastUpdatedText.value = ''
    return
  }

  const diff = Date.now() - ts

  if (diff < 60_000) {
    lastUpdatedText.value = 'nyss'
  } else if (diff < 60 * 60_000) {
    lastUpdatedText.value = 'för ' + Math.floor(diff / 60_000) + ' min sedan'
  } else {
    lastUpdatedText.value = new Date(ts).toLocaleString()
  }
}
</script>

<template>
  <header>
    <div class="header-left">
      <img alt="Logo" class="logo" src="@/assets/icons/logo.png" />
      <div class="wrapper">
        <h1>AX News</h1>
        <h2>Nyheter från Åland</h2>
      </div>
    </div>
    <div v-if="lastUpdatedText" class="last-updated">Senast uppdaterad: {{ lastUpdatedText }}</div>
  </header>
  <hr />

  <main>
    <template v-if="showSkeleton">
      <NewsItem v-for="news in fakeNews" :key="news.id" :newsItem="news" />
    </template>
    <template v-else>
      <NewsItem v-for="news in allNews" :key="news.id" :newsItem="news" />
    </template>
  </main>
  <OfflineNotifyer />
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  line-height: 1.5;
  padding-right: calc(var(--section-gap) / 2);
}
.header-left {
  display: flex;
  align-items: flex-start; /* överkant */
  gap: 0.75rem;
}
.logo {
  margin: 0 2rem 0 0;
  width: 50px;
  content: url('@/assets/icons/logo.png');
}
hr {
  height: 2px;
  border: none;
  background: linear-gradient(to right, blue, yellow, red);
  margin-bottom: 0.2rem;
}

main {
  flex: 1;
  overflow: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.last-updated {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  font-size: 0.7rem;
  opacity: 0.7;
}
@media (prefers-color-scheme: dark) {
  .logo {
    content: url('@/assets/icons/logo_dark.png');
  }
}
</style>
