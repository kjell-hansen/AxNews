<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps(['newsItem'])
const windowWidth = ref(window.innerWidth)

const updateWidth = () => {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', updateWidth)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth)
})

function stripHtml(html) {
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}
</script>

<template>
  <div :class="newsItem.isSkeleton ? 'skeleton' : ''" class="card">
    <header>
      <img
        :alt="stripHtml(newsItem.imageTitle ?? 'skeleton')"
        :src="newsItem.image"
        :title="stripHtml(newsItem.imageTitle ?? 'skeleton')"
      />
      <h3>{{ newsItem.title }}</h3>
    </header>
    <p v-html="newsItem.excerpt" />
    <footer>
      <hr />
      <p v-if="!newsItem.isSkeleton">{{ newsItem.author ?? '' }}<br />{{ newsItem.date ?? '' }}</p>
    </footer>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  margin: 0.8rem;
  padding: 0.2rem;
  border: 1px solid var(--color-border);
  max-width: 20rem;
}
.skeleton {
  background-color: var(--color-background-mute);
  opacity: 30%;
}
.card:hover {
  box-shadow:
    0px 5px 5px -3px var(--color-border-hover),
    0px 8px 10px 1px var(--color-border-hover),
    0px 3px 14px 2px var(--color-border-hover);
}
header {
  display: flex;
  align-items: start;
  gap: 0.5rem;
}
header img {
  max-width: 100px;
  width: 10rem;
}
h3 {
  font-weight: bold;
}
.card footer {
  margin-top: auto;
  font-size: small;
}
hr {
  width: 90%;
  margin: 0.5rem auto;
  border: 1px solid var(--color-border);
}
footer p {
  text-align: right;
}
</style>
