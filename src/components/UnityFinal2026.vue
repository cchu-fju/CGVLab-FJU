<script setup>
import { computed } from 'vue'

const props = defineProps({ existing: { type: Array, default: () => [] } })

// Student names and IDs are masked before publication.
// Sources: 1151 Unity3D VR final project.pdf, pages 1–16; G8 title from page 17 summary.
// Project resource URLs are preserved from previously supplied group submissions.
const updates = [
  {group:1, title:"府仁大學", members:"414OOO204 江O樺、414OOO357 廖O睿、414OOO383 陳O楷、414OOO515 吳O晏、414OOO589 李O豪", site:"https://xinq-service-3646.ai.studio/"},
  {group:2, title:"驚魂密室 Escape VR", members:"414OOO193 嚴O揚、414OOO313 林O儒、414OOO577 俞O澄", youtube:'https://youtu.be/Vj9dk7Ik9yI', slides:'https://docs.google.com/presentation/d/1r-_cBrwQa2Alj6oBoTv4503cjIe3lZdD_y9QVRA0GQg/edit', github:'https://github.com/Helckerio/VR_final', game:'https://drive.google.com/file/d/18cKilkFnhyQ7thHzeRU7CG3ZqX8PqHNh/view?usp=drive_link', label:'APK 下載'},
  {group:3, title:"3D 球大戰", members:"414OOO650 陳O希、414OOO387 張O翔、414OOO430 劉O齊、414OOO636 簡O安、414OOO545 吳O宇", slides:"https://docs.google.com/presentation/d/18VDsPjx0BxXzU6wh8U23XhWcvnjTVkBXRzUEDJ8BCI4/edit"},
  {group:4, title:"毀滅倒數", members:"414OOO375 張O鈞、414OOO301 張O煥、414OOO208 陳O笙、414OOO698 趙O", video:'https://drive.google.com/file/d/1MuPZsKKmvX6clfBv6rOkswsmiv58ydk6/view?usp=sharing', slides:'https://canva.link/rqjr8pxebwdx4yy', github:'https://github.com/Markchang522/Zombie.git'},
  {group:5, title:"礦世奇才", members:"412OOO383 林O甫、412OOO448 黃O臻、412OOO462 劉O昇、412OOO620 高O皓", slides:"https://docs.google.com/presentation/d/1B6KBA7sWAreYpMW94WecT_TNIVnIJnOGyz3u-Sixo8o/edit"},
  {group:6, title:"感染日", members:"414OOO026 顏O庭、414OOO466 顏O鈞、414OOO040 謝O佑、414OOO428 阮O英", youtube:'https://youtu.be/BiE3hrB8ubk', slides:'https://docs.google.com/presentation/d/1iJD2_qMbrJV0UmNydgiK3ZrsV5jMbWwl/edit?usp=sharing&ouid=112778455596649424748&rtpof=true&sd=true', github:'https://github.com/chengyou1126/1151VR-Unity-final-project', game:'https://drive.google.com/file/d/1GCG9_SKGMHB7OiTtz7eMdz0qpRxxWjkX/view?usp=sharing', label:'遊戲下載'},
  {group:7, title:"末日守護 3D", members:"414OOO090 徐O澤、414OOO337 徐O駿、414OOO129 劉O學、414OOO064 王O驊", youtube:'https://youtu.be/GjPVsC35T-Y', slides:'https://canva.link/zzl9z5tamvdrimz', github:'https://github.com/ADqua39520/doomday3D/tree/final', game:'https://drive.google.com/file/d/1KuYakodgoWIcREyNHfaCQlfyeLyRs58J/view?usp=sharing', label:'遊戲下載'},
  {group:8, title:"深海迴廊", members:"413OOO522 陳O宇、414OOO228 陳O宥、414OOO278 王O鋒、414OOO167 郝O奇", youtube:'https://youtu.be/A1MI5CV2oJA?si=25QfnFpLpFN_D27R', slides:'https://docs.google.com/presentation/d/1cIh0jMX9QxNlXghpi7ZGqODyD0Rll5t2/edit?usp=drive_link&ouid=106574080869858907937&rtpof=true&sd=true', github:'https://github.com/GxDoDoxG/UnderTheSeal.git', game:'https://drive.google.com/drive/folders/1Odr4WchOVUd7uQMee8uK0yJK5nWD4ydM?usp=sharing', label:'Windows 遊戲專案'},
  {group:9, title:"forest hunting", members:"412OOO141 陳O珊、414OOO199 陳O文、414OOO369 邱O翔", youtube:'https://youtu.be/s2oADpwQyMM', slides:'https://canva.link/j1xkddy8tacvur0', github:'https://github.com/Shan11111111/1151VR-FinalProject'},
  {group:10, title:"作品資料待補", members:"414OOO058 簡O涓、414OOO292 涂O菲、F15OOO011 尚O妃、F15OOO011 萬O語"},
  {group:11, title:"Just a Normal Baby", members:"414OOO668 陳O希、414OOO404 李O霓、414OOO193 王O晰", youtube:'https://youtu.be/hE9YA1_PCdI', slides:'https://canva.link/kqtex5f65r4lysy', github:'https://github.com/li07777/Final', game:'https://drive.google.com/file/d/15SbUbunsfFuUOvK0B4MF1sMLd_JoeZ8w/view?usp=sharing', label:'Windows 遊戲下載與操作說明'},
  {group:12, title:"After the Storm 密室逃脫 VR", members:"412OOO484 何O瑤、414OOO155 戴O如、414OOO210 黃O芯、414OOO569 李O玹", slides:"https://www.canva.com/design/DAHXwjfjhO4/Sf9zGDyLt2Orbl-PfJXS9g/edit"},
  {group:13, title:"斷電太空站 Escape", members:"414OOO272 劉O勳、414OOO284 張O瑜、414OOO519 鄭O廷、414OOO533 謝O宇、414OOO648 陳O威", slides:"https://docs.google.com/presentation/d/1kee_F-DBWtFQ_YPxP1RuIBa3dFtU69mQHQ246RV-qvU/edit"},
  {group:14, title:"Sushi Master", members:"414OOO351 董O彤、414OOO246 高O晴、414OOO363 王O靜、414OOO349 陳O恩", youtube:'https://youtu.be/5pZdiwJrDH0?si=0eLtNCuKvENtGlNm', slides:'https://canva.link/g65adqc9t13fg7e', github:'https://github.com/cheese91383/Sushi-Master', game:'https://drive.google.com/drive/folders/1lqI3UYdj-pLqQTAbcLB7iNdhqMoLjcfm?usp=sharing', label:'雲端檔案'},
  {group:15, title:"逃離 MEME 世界", members:"414OOO105 謝O如、414OOO117 陳O筠、414OOO624 歐O涵", slides:"https://www.canva.com/design/DAHXwk-AYlU/wtaATd7g106ILHNxWALgLA/edit"},
  {group:16, title:"Back Room", members:"414OOO216 藍O竣、414OOO307 林O安、414OOO620 王O麟、414OOO296 賴O皓、414OOO498 陳O元", slides:"https://www.canva.com/design/DAHYa1gQdTY/06pE3Biu3BVyZQ8DW9dQ2Q/edit"}
]

const colors = ['#377fc8','#24a37d','#d9aa37','#9364c5','#d95462']
const groups = computed(() => {
  const existingByGroup = new Map(props.existing.map(x => [Number(x.group), x]))
  for (const update of updates) {
    existingByGroup.set(update.group, { ...existingByGroup.get(update.group), ...update })
  }
  return [...existingByGroup.values()].sort((a,b) => a.group - b.group)
})
// 依原始組員順序，每位學生單獨顯示一行；最多五行高度一致。
function memberLines(value) {
  return String(value || '').split('、').map(x => x.trim()).filter(Boolean).slice(0, 5)
}
function videoId(url) {
  if (!url) return ''
  if (/^[\w-]{11}$/.test(url)) return url
  try {
    const u = new URL(url)
    const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') || u.pathname.split('/')[2]
    return /^[\w-]{11}$/.test(id || '') ? id : ''
  } catch { return '' }
}
function googleDrivePreview(url) {
  if (!url) return ''
  const m = url.match(/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)\//)
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : ''
}
</script>

<template>
  <div class="media-grid unity-final-gallery">
    <article v-for="(item, i) in groups" :key="item.group" class="media-card glass-card"
      :style="{borderTop: '5px solid ' + colors[i % colors.length]}">
      <span class="eyebrow">2026 · FINAL PROJECT</span>
      <h3>G{{ item.group }} · {{ item.title || '作品資料待補' }}</h3>
      <section class="unity-final-roster" :aria-label="'G' + item.group + ' 組員名單'">
        <strong class="unity-final-roster-label">組員：</strong>
        <div class="unity-final-roster-lines">
          <div v-for="(member, idx) in memberLines(item.members)" :key="idx" class="unity-final-roster-line">{{ member }}</div>
          <div v-if="!memberLines(item.members).length" class="unity-final-roster-line unity-final-roster-pending">待補資料</div>
        </div>
      </section>
      <div class="video-frame">
        <iframe v-if="videoId(item.youtube)" :src="'https://www.youtube-nocookie.com/embed/' + videoId(item.youtube)"
          :title="'G' + item.group + ' Demo'" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>
        <iframe v-else-if="googleDrivePreview(item.video)" :src="googleDrivePreview(item.video)"
          :title="'G' + item.group + ' Google Drive Demo'" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe>
        <div v-else class="media-placeholder"><strong>期末專案</strong><small>影片待提供</small></div>
      </div>
      <div class="final-links">
        <a v-if="videoId(item.youtube)" :href="'https://youtu.be/' + videoId(item.youtube)" target="_blank" rel="noopener noreferrer">▶ YouTube Demo</a>
        <a v-if="item.video" :href="item.video" target="_blank" rel="noopener noreferrer">▶ Google Drive 影片 ↗</a>
        <a v-if="item.slides" :href="item.slides" target="_blank" rel="noopener noreferrer">▣ 期末簡報 ↗</a>
        <a v-if="item.github" :href="item.github" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a v-if="item.game" :href="item.game" target="_blank" rel="noopener noreferrer">↓ {{ item.label || '遊戲下載' }}</a>
        <a v-if="item.site" :href="item.site" target="_blank" rel="noopener noreferrer">↗ 專案網站</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.unity-final-gallery .media-card { display: flex; flex-direction: column; }
.unity-final-gallery .media-card h3 { min-height: 3.15em; }
.unity-final-roster { margin: 0 0 14px; font-size: 0.98rem; line-height: 1.4; }
.unity-final-roster-label { display: block; margin-bottom: 4px; }
.unity-final-roster-lines { display: grid; grid-template-rows: repeat(5, 1.65rem); }
.unity-final-roster-line { height: 1.65rem; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; overflow-wrap: normal; font-variant-numeric: tabular-nums; }
.unity-final-roster-pending { color: #707780; }
.unity-final-gallery .final-links { margin-top: 14px; }
.final-links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.final-links a { display:inline-block; padding:8px 12px; border:1px solid currentColor; border-radius: 6px; font-weight:600; font-size: 1rem; text-decoration:none; }
.final-links a:hover { text-decoration: underline; }
</style>
