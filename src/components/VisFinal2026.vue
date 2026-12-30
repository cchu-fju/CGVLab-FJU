<template>
  <div class="vis-final-grid">
    <article v-for="item in items" :key="item.group" class="vis-final-card glass-card" :style="{ '--vis-accent': accents[(item.group - 1) % accents.length] }">
      <header class="vis-final-heading">
        <span class="vis-final-kicker">2026 · FINAL PROJECT · GROUP {{ String(item.group).padStart(2, '0') }}</span>
        <h3>G{{ item.group }}<span v-if="item.title"> · {{ item.title }}</span></h3>
      </header>
      <div class="vis-final-frame">
        <iframe v-if="videoId(item.youtube)" :src="'https://www.youtube-nocookie.com/embed/' + videoId(item.youtube)" :title="'VIS 第'+item.group+'組期末專案 YouTube 導覽'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <div v-else class="vis-final-placeholder"><span aria-hidden="true">▶</span><strong>期末專案影片待補</strong><small>Group {{ String(item.group).padStart(2, '0') }}</small></div>
      </div>
      <nav v-if="item.youtube || item.slides || item.github || item.website" class="vis-final-links" :aria-label="'第'+item.group+'組期末作品連結'">
        <a v-if="item.youtube" :href="item.youtube" target="_blank" rel="noopener noreferrer" title="YouTube Demo" :aria-label="'G'+item.group+' YouTube Demo'"><img :src="iconUrl('youtube')" alt="YouTube" width="33" height="33" /></a>
        <a v-if="item.slides" :href="item.slides" target="_blank" rel="noopener noreferrer" title="期末簡報" :aria-label="'G'+item.group+' 期末簡報'"><img :src="iconUrl('slides')" alt="期末簡報" width="33" height="33" /></a>
        <a v-if="item.github" :href="item.github" target="_blank" rel="noopener noreferrer" title="GitHub 專案" :aria-label="'G'+item.group+' GitHub 專案'"><img :src="iconUrl('github')" alt="GitHub" width="33" height="33" /></a>
        <a v-if="item.website" :href="item.website" target="_blank" rel="noopener noreferrer" title="GitHub Pages 網站" :aria-label="'G'+item.group+' GitHub Pages 網站'"><img :src="iconUrl('website')" alt="互動網站" width="33" height="33" /></a>
      </nav>
      <p v-else class="vis-final-empty">簡報、程式碼與網站連結待補</p>
    </article>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { visFinal2026 } from '../visFinal2026'
const props = defineProps({ existing: { type: Array, default: () => [] } })
const accents = ['#3279c4','#18a184','#d5a443','#9264c8','#d95766']
const resources = new Map(visFinal2026.map(item => [item.group, item]))
const items = computed(() => Array.from({ length: 10 }, (_, idx) => {
  const group = idx + 1
  const current = props.existing.find(item => Number(item.group) === group) || {}
  const updated = resources.get(group) || {}
  return { ...current, ...updated, group, title: current.title || '' }
}))
function iconUrl(name) { return `${import.meta.env.BASE_URL}icons/vis-final/${name}.svg` }
function videoId(value) {
  if (!value) return ''
  const v = String(value).trim()
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v
  try {
    const url = new URL(v)
    if (!['youtube.com','www.youtube.com','m.youtube.com','youtu.be','www.youtu.be','youtube-nocookie.com','www.youtube-nocookie.com'].includes(url.hostname)) return ''
    const id = url.hostname.includes('youtu.be') ? url.pathname.split('/')[1] : url.pathname.startsWith('/embed/') || url.pathname.startsWith('/shorts/') ? url.pathname.split('/')[2] : url.searchParams.get('v')
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : ''
  } catch { return '' }
}
</script>

<style scoped>
.vis-final-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr)); gap:20px; }
.vis-final-card { border-top:5px solid var(--vis-accent); border-radius:12px; overflow:hidden; padding:18px; display:flex; flex-direction:column; min-width:0; gap:12px; }
.vis-final-heading { min-height:70px; }
.vis-final-kicker { font-size:.77rem; font-weight:700; letter-spacing:.07em; color:var(--vis-accent); }
.vis-final-heading h3 { font-size:1.2rem; line-height:1.35; margin:7px 0 0; overflow-wrap:anywhere; }
.vis-final-frame { position:relative; width:100%; aspect-ratio:16/9; background:#1f2937; border-radius:9px; overflow:hidden; }
.vis-final-frame iframe { width:100%; height:100%; border:0; }
.vis-final-placeholder { height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:#f0f5fa; text-align:center; }
.vis-final-placeholder span { font-size:2.2rem; }
.vis-final-placeholder small { opacity:.7; }
.vis-final-links { display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:9px; margin-top:auto; padding-top:5px; min-height:54px; }
.vis-final-links a { display:inline-flex; align-items:center; justify-content:center; width:50px; height:50px; background:#fff; border:1px solid #dbe3ee; border-radius:10px; transition:transform .16s ease,box-shadow .16s ease; }
.vis-final-links a:hover,.vis-final-links a:focus-visible { transform:translateY(-2px); box-shadow:0 4px 10px #0002; }
.vis-final-links img { display:block; width:33px; height:33px; object-fit:contain; }
.vis-final-empty { margin:auto 0 0; color:#667; text-align:center; font-size:.9rem; }
@media (max-width:500px) { .vis-final-card { padding:14px; } }
</style>
