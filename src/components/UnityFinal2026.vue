<script setup>
import { computed } from 'vue'

const props = defineProps({ existing: { type: Array, default: () => [] } })

// Student names and IDs are masked before publication.
// Sources: 1151 Unity3D VR final project.pdf, pages 1–16; G8 title from page 17 summary.
// Project resource URLs are preserved from previously supplied group submissions.
const updates = [
  {group:1, title:"府仁大學", members:"414OOO204 江O樺、414OOO357 廖O睿、414OOO383 陳O楷、414OOO515 吳O晏、414OOO589 李O豪", site:"https://xinq-service-3646.ai.studio/", slides:"https://docs.google.com/presentation/d/1FCiMtGNDyP2u2II31pyQRqmg4ufZH4mTYy6dxA5EGj8/edit?usp=sharing", youtube:"https://youtu.be/Af7XPSdpKWg", github:"https://github.com/N4OG4/1151VR-Final-Group1-Saint_Yen_Tower_Defense"},
  {group:2, title:"驚魂密室 Escape VR", members:"414OOO193 嚴O揚、414OOO313 林O儒、414OOO577 俞O澄", youtube:'https://youtu.be/Vj9dk7Ik9yI', slides:'https://docs.google.com/presentation/d/1r-_cBrwQa2Alj6oBoTv4503cjIe3lZdD_y9QVRA0GQg/edit', github:'https://github.com/Helckerio/VR_final', game:'https://drive.google.com/file/d/18cKilkFnhyQ7thHzeRU7CG3ZqX8PqHNh/view?usp=drive_link', label:'APK 下載'},
  {group:3, title:"3D 球大戰", members:"414OOO650 陳O希、414OOO387 張O翔、414OOO430 劉O齊、414OOO636 簡O安、414OOO545 吳O宇", slides:"https://docs.google.com/presentation/d/18VDsPjx0BxXzU6wh8U23XhWcvnjTVkBXRzUEDJ8BCI4/edit", slides:"https://docs.google.com/presentation/d/1T2EmFwdkH_i37ZwlMTKoWoJdWwYFDVpm5x3d3_4hGHY/edit?slide=id.h33165ad4c2a93d14_1_0#slide=id.h33165ad4c2a93d14_1_0", youtube:"https://www.youtube.com/watch?v=s69cTTxp-go&t=5s", github:"https://github.com/yancey1150-beep/BallVsBall", game:"https://drive.google.com/file/d/1ciZcfON8m47CY6Vac0NTacjO9CEOG79p/view"},
  {group:4, title:"毀滅倒數", members:"414OOO375 張O鈞、414OOO301 張O煥、414OOO208 陳O笙、414OOO698 趙O", video:'https://drive.google.com/file/d/1MuPZsKKmvX6clfBv6rOkswsmiv58ydk6/view?usp=sharing', slides:'https://canva.link/rqjr8pxebwdx4yy', github:'https://github.com/Markchang522/Zombie.git', game:"https://drive.google.com/file/d/1yLMn-uoFUX_AsPYVgd5-6BAC4eA-Vn-I/view?usp=sharing"},
  {group:5, title:"礦世奇才", members:"412OOO383 林O甫、412OOO448 黃O臻、412OOO462 劉O昇、412OOO620 高O皓", slides:"https://docs.google.com/presentation/d/18xdDBg6wi3qDbqY2QA_bnRiqVVBbGjGj/edit?slide=id.h6260ce6048fbb8d6_5_0#slide=id.h6260ce6048fbb8d6_5_0", youtube:"https://www.youtube.com/watch?v=enzjI83zwP0", github:"https://github.com/OuO1234567888/Mine-VR", game:"https://drive.google.com/drive/folders/1VEGvTC3AbzHNOGxAPs3I77Ff4RzzlAi2"},
  {group:6, title:"感染日", members:"414OOO026 顏O庭、414OOO466 顏O鈞、414OOO040 謝O佑、414OOO428 阮O英", youtube:'https://youtu.be/BiE3hrB8ubk', slides:'https://docs.google.com/presentation/d/1iJD2_qMbrJV0UmNydgiK3ZrsV5jMbWwl/edit?usp=sharing&ouid=112778455596649424748&rtpof=true&sd=true', github:'https://github.com/chengyou1126/1151VR-Unity-final-project', game:'https://drive.google.com/file/d/1GCG9_SKGMHB7OiTtz7eMdz0qpRxxWjkX/view?usp=sharing', label:'遊戲下載'},
  {group:7, title:"末日守護 3D", members:"414OOO090 徐O澤、414OOO337 徐O駿、414OOO129 劉O學、414OOO064 王O驊", youtube:'https://youtu.be/GjPVsC35T-Y', slides:'https://canva.link/zzl9z5tamvdrimz', github:'https://github.com/ADqua39520/doomday3D/tree/final', game:'https://drive.google.com/file/d/1KuYakodgoWIcREyNHfaCQlfyeLyRs58J/view?usp=sharing', label:'遊戲下載'},
  {group:8, title:"深海迴廊", members:"413OOO522 陳O宇、414OOO228 陳O宥、414OOO278 王O鋒、414OOO167 郝O奇", youtube:'https://youtu.be/A1MI5CV2oJA?si=25QfnFpLpFN_D27R', slides:'https://docs.google.com/presentation/d/1cIh0jMX9QxNlXghpi7ZGqODyD0Rll5t2/edit?usp=drive_link&ouid=106574080869858907937&rtpof=true&sd=true', github:'https://github.com/GxDoDoxG/UnderTheSeal.git', game:'https://drive.google.com/drive/folders/1Odr4WchOVUd7uQMee8uK0yJK5nWD4ydM?usp=sharing', label:'Windows 遊戲專案'},
  {group:9, title:"forest hunting", members:"412OOO141 陳O珊、414OOO199 陳O文、414OOO369 邱O翔", youtube:'https://youtu.be/s2oADpwQyMM', slides:'https://canva.link/j1xkddy8tacvur0', github:'https://github.com/Shan11111111/1151VR-FinalProject', game:"https://drive.google.com/file/d/1ZsGiRNsCkswfjvvWxTayBg-tfdLRPd7q/view"},
  {group:10, title:"迷霧莊園", members:"414OOO058 簡O涓、414OOO292 涂O菲、F15OOO011 尚O妃、F15OOO011 萬O語", slides:"https://www.canva.com/design/DAHe1GCPTys/RfeRbzhcjGW5kvcgb-ppqw/view?utm_content=DAHe1GCPTys&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hcfe177267d", youtube:"https://www.youtube.com/watch?v=Tv1HOFgT6p8", github:"https://github.com/vivian951108-png/Group10-Final", game:"https://drive.google.com/drive/u/0/folders/1ntNFmPcKk9AbtfhYSoBP7qHPjatyUQFX"},
  {group:11, title:"Just a Normal Baby", members:"414OOO668 陳O希、414OOO404 李O霓、414OOO193 王O晰", youtube:'https://youtu.be/hE9YA1_PCdI', slides:'https://canva.link/kqtex5f65r4lysy', github:'https://github.com/li07777/Final', game:'https://drive.google.com/file/d/15SbUbunsfFuUOvK0B4MF1sMLd_JoeZ8w/view?usp=sharing', label:'Windows 遊戲下載與操作說明'},
  {group:12, title:"After the Storm 密室逃脫 VR", members:"412OOO484 何O瑤、414OOO155 戴O如、414OOO210 黃O芯、414OOO569 李O玹", slides:"https://www.canva.com/design/DAHXwjfjhO4/Sf9zGDyLt2Orbl-PfJXS9g/edit", slides:"https://www.canva.com/design/DAHdqSqJPng/4-n-CgonBjL0UFC7ckscOQ/edit", youtube:"https://www.youtube.com/watch?v=vwI1qfwouZo", github:"https://github.com/ChinYiu4HW/1151VR-Final-412401484-Group12/tree/main", game:"https://drive.google.com/drive/folders/1CuBW09wRDVYYSBgq0eAruk-ru2s8Tl5r"},
  {group:13, title:"斷電太空站 Escape", members:"414OOO272 劉O勳、414OOO284 張O瑜、414OOO519 鄭O廷、414OOO533 謝O宇、414OOO648 陳O威", slides:"https://docs.google.com/presentation/d/1kee_F-DBWtFQ_YPxP1RuIBa3dFtU69mQHQ246RV-qvU/edit", slides:"https://docs.google.com/presentation/d/1JaJ-l5fiP6GvAqmQweFnvZFkIn6zaeF-6x-CTXw_CnI/edit?slide=id.p1#slide=id.p1", youtube:"https://www.youtube.com/watch?v=JP03yBltKLE", github:"https://github.com/DanielHsieh2533/1151VR-FinalProject-G13", game:"https://fjucloud-my.sharepoint.com/personal/414262533_cloud_fju_edu_tw/_layouts/15/onedrive.aspx?id=%2Fpersonal%2F414262533%5Fcloud%5Ffju%5Fedu%5Ftw%2FDocuments%2F1151VR%2DG13&ga=1&share=cgoe%5Fj4wIK22RIxo32vquHFnEgUDyg8uVTCNKUcpYvIteY6rjA&lpmkr=mOh77Sf8KAQ"},
  {group:14, title:"Sushi Master", members:"414OOO351 董O彤、414OOO246 高O晴、414OOO363 王O靜、414OOO349 陳O恩", youtube:'https://youtu.be/5pZdiwJrDH0?si=0eLtNCuKvENtGlNm', slides:'https://canva.link/g65adqc9t13fg7e', github:'https://github.com/cheese91383/Sushi-Master', game:'https://drive.google.com/drive/folders/1lqI3UYdj-pLqQTAbcLB7iNdhqMoLjcfm?usp=sharing', label:'雲端檔案'},
  {group:15, title:"逃離 MEME 世界", members:"414OOO105 謝O如、414OOO117 陳O筠、414OOO624 歐O涵", slides:"https://www.canva.com/design/DAHXwk-AYlU/wtaATd7g106ILHNxWALgLA/edit", slides:"https://www.canva.com/design/DAHeSMJOAXc/Jz6-1bW_1voXwGF4-zz-7g/view?utm_content=DAHeSMJOAXc&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h77101f0d15", youtube:"https://www.youtube.com/watch?v=pvZMEx5FIOs", github:"https://github.com/ou61113/-1151VR-final-15", game:"https://drive.google.com/file/d/1-RYjjjwx6fNZAW0-x5MDCSZaoCOnIggR/view"},
  {group:16, title:"Back Room", members:"414OOO216 藍O竣、414OOO307 林O安、414OOO620 王O麟、414OOO296 賴O皓、414OOO498 陳O元", slides:"https://www.canva.com/design/DAHYa1gQdTY/06pE3Biu3BVyZQ8DW9dQ2Q/edit", github:"https://github.com/cirmicm/Final", youtube:"https://www.youtube.com/watch?v=GYMIVjqaBYs"}
]

// Vite GitHub Pages BASE_URL /CGVLab-FJU/ is automatically applied.
function iconPath(name) {
  return `${import.meta.env.BASE_URL}icons/vr-final/${name}.svg`
}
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
      <nav class="final-icon-links" :aria-label="'G' + item.group + ' 作品相關連結'">
        <a v-if="videoId(item.youtube)" :href="item.youtube" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' YouTube Demo'" title="YouTube Demo">
          <img :src="iconPath('youtube')" alt="YouTube 影片" width="36" height="36" loading="lazy" />
        </a>
        <a v-if="item.video" :href="item.video" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' Google Drive 影片'" title="Google Drive 影片">
          <img :src="iconPath('video')" alt="Google Drive 影片" width="36" height="36" loading="lazy" />
        </a>
        <a v-if="item.slides" :href="item.slides" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' 期末簡報'" title="期末簡報">
          <img :src="iconPath('slides')" alt="期末簡報" width="36" height="36" loading="lazy" />
        </a>
        <a v-if="item.github" :href="item.github" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' GitHub 專案'" title="GitHub 原始碼">
          <img :src="iconPath('github')" alt="GitHub" width="36" height="36" loading="lazy" />
        </a>
        <a v-if="item.game" :href="item.game" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' ' + (item.label || '遊戲下載')" :title="item.label || '遊戲下載'">
          <img :src="iconPath('download')" alt="遊戲下載" width="36" height="36" loading="lazy" />
        </a>
        <a v-if="item.site" :href="item.site" class="final-icon-link" target="_blank" rel="noopener noreferrer" :aria-label="'G' + item.group + ' 專案網站'" title="專案網站">
          <img :src="iconPath('site')" alt="專案網站" width="36" height="36" loading="lazy" />
        </a>
      </nav>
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
.unity-final-gallery .final-icon-links { margin-top: auto; padding-top: 14px; }
.final-icon-links { display:flex; flex-wrap:wrap; align-items:center; gap:10px; min-height:68px; }
.final-icon-link { display:inline-flex; width:54px; height:54px; align-items:center; justify-content:center; border:1px solid #dce2eb; border-radius:9px; background:rgba(255,255,255,.92); transition:transform .15s,box-shadow .15s; }
.final-icon-link:hover, .final-icon-link:focus-visible { transform:translateY(-2px); box-shadow:0 4px 12px rgba(0,0,0,.15); outline-offset:3px; }
.final-icon-link img { display:block; width:36px; height:36px; object-fit:contain; }
@media (max-width:480px) {.final-icon-link {width:48px;height:48px;}.final-icon-links {gap:7px;}}
</style>
