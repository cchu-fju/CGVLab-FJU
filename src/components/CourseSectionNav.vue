<template>
  <div v-if="location === 'top'" class="section-edge-nav section-edge-nav--top">
    <button v-if="index > 0" type="button" class="section-edge-link" @click="jump(sections[index - 1].id)" :aria-label="'前往上一區：' + sections[index-1].label">
      <span aria-hidden="true">↑</span> 上一區：{{ sections[index - 1].label }}
    </button>
    <button v-else type="button" class="section-edge-link" @click="backToTop" aria-label="返回年度選單">↑ 返回年度選單</button>
  </div>
  <div v-else class="section-edge-nav section-edge-nav--bottom">
    <button v-if="index < sections.length - 1" type="button" class="section-edge-link" @click="jump(sections[index + 1].id)" :aria-label="'前往下一區：' + sections[index + 1].label">
      <span aria-hidden="true">↓</span> 下一區：{{ sections[index + 1].label }}
    </button>
    <span v-else class="section-edge-placeholder">已是最後一區</span>
    <button type="button" class="section-edge-link section-edge-link--top" @click="backToTop" aria-label="回到課程頁面最上方">
      <span aria-hidden="true">↑</span> 回到最上方
    </button>
  </div>
</template>

<script setup>
defineProps({
  sections: { type: Array, required: true },
  index: { type: Number, required: true },
  location: { type: String, required: true }
})
function jump(id) {
  const node = document.getElementById(id)
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function backToTop() {
  const node = document.querySelector('.course-page .course-hero')
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
