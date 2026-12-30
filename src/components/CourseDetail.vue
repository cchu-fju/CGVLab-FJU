<template>
  <div v-if="course" class="container course-page" :style="{'--course-accent':course.color}">
    <template v-if="isVISGroupDetail || isVISHW1Detail || isVISHW2Detail">
      <a class="back-link" :href="`${siteBase}#/course/visualization`">← 返回資料分析與視覺化課程</a>
      <section class="vis-detail glass-card" :style="{'--card-accent':selectedGroup.color}">
        <span class="eyebrow">2026 · DATA ANALYSIS & VISUALIZATION · {{ isVISHW1Detail ? "HW1 · FEATURED WORK" : isVISHW2Detail ? "HW2 · FEATURED WORK" : "HW3" }}</span>
        <div class="vis-detail-num">{{ (isVISHW1Detail || isVISHW2Detail) ? "FEATURED WORK " + String(selectedGroup.id).padStart(2,"0") : "GROUP " + String(selectedGroup.group).padStart(2,"0") }}</div>
        <h1>{{ selectedGroup.title }}</h1>
        <p class="course-subtitle">{{ selectedGroup.subtitle }}</p>
        <p class="vis-members"><strong>組員：</strong>{{ selectedGroup.members }}</p>
        <p>{{ selectedGroup.description }}</p>
        <div class="vis-detail-actions"><a v-if="selectedGroup.url" class="btn primary" :href="selectedGroup.url" target="_blank" rel="noopener noreferrer" aria-label="在新視窗開啟互動網頁">↗ 開啟互動網頁</a><a v-if="selectedGroup.github" class="btn outline" :href="selectedGroup.github" target="_blank" rel="noopener noreferrer">⌘ GitHub 程式碼</a><a v-if="selectedGroup.youtube" class="btn outline" :href="selectedGroup.youtube" target="_blank" rel="noopener noreferrer">▶ YouTube 作品影片</a></div>
        <div v-if="youtubeId(selectedGroup.youtube)" class="video-frame vis-detail-video"><iframe :src="'https://www.youtube-nocookie.com/embed/'+youtubeId(selectedGroup.youtube)" :title="selectedGroup.title+'作品影片'" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
        <p class="vis-source-note">互動網頁由各組學生自行維護，點擊外部連結會在新分頁開啟。作品內容及研究結論均為學生課堂成果。</p>
      </section>
    </template>
    <template v-else>
    <a class="back-link" href="#teaching">← 返回 Teaching 課程列表</a>
    <div class="course-hero glass-card"><span class="eyebrow">CGV LAB · TEACHING SHOWCASE</span><h1>{{ course.title }}</h1><p class="course-subtitle">{{ course.subtitle }}</p><p>{{ course.intro }}</p><span class="pending-note">展示欄位已建立 · 影片與圖片將於取得授權後逐步更新</span></div>
    <div v-if="['visualization','unity','hci'].includes(slug)" class="vis-year-selector glass-card" :class="{'unity-year-selector':slug === 'unity'}">
      <div><span class="eyebrow">COURSE ARCHIVE · 年度作品</span><h2>選擇課程年份</h2><p>請點選年份，載入該年度的作業、互動作品與期末專案。</p></div>
      <button type="button" class="vis-year-button" :aria-pressed="selectedYear === 2026" @click="selectedYear = selectedYear === 2026 ? null : 2026">2026 年 <span>{{ selectedYear === 2026 ? '收合 −' : '展開 ＋' }}</span></button>
    </div>
    <nav v-if="selectedYear === 2026 && navSections.length" class="course-jump-panel" aria-label="2026 年課程區塊導覽"><span class="course-jump-caption">2026 · 快速前往各作業與專案</span><div class="course-jump-pills"><button v-for="part in navSections" :key="part.id" type="button" class="course-jump-button" @click="jumpToCourseSection(part.id)">{{ part.label }}</button></div></nav>

    <template v-if="course.assignments && (!['visualization','unity'].includes(slug) || selectedYear === 2026)">
      <section v-for="(a,ai) in course.assignments" :key="ai" class="course-section" :id="'assignment-'+(ai+1)" :class="['course-section--nav', { 'course-section--tinted': ai % 2 === 1 }]" data-course-nav="assignment">
        <CourseSectionNav :sections="navSections" :index="ai" location="top" />
        <div class="course-section-title"><span class="color-marker">{{ String(ai+1).padStart(2,'0') }}</span><div><span class="eyebrow">ASSIGNMENT</span><h2>{{a.title}}</h2><p v-if="a.description">{{a.description}}</p></div></div>
        <div v-if="slug === 'visualization' && ai === 0" class="vis-groups-grid vis-featured-grid">
          <article v-for="item in visHW1Featured" :key="item.id" class="vis-group-card glass-card" :style="{'--card-accent':item.color}">
            <div class="vis-group-cover" aria-hidden="true"><span class="cover-year">115-1 · 2026 · HW1</span><span class="cover-symbol">{{ item.symbol }}</span><span class="cover-topic">{{ item.category }}</span></div>
            <div class="vis-group-index">優秀作業 · TOP SELECTED {{ String(item.id).padStart(2,'0') }}</div>
            <h3><a class="vis-card-primary-link" :href="hw1DetailLink(item.id)" target="_blank" rel="noopener noreferrer">{{ item.title }} <span aria-hidden="true">↗</span></a></h3>
            <p class="vis-group-members">{{ item.members }}</p>
            <p>{{ item.description }}</p>
            <div class="vis-group-links">
              <a v-if="item.url" class="vis-icon-link" :href="item.url" target="_blank" rel="noopener noreferrer">↗ <span>互動網頁</span></a>
              <a class="vis-github-link" :href="item.github" target="_blank" rel="noopener noreferrer">⌘ <span>GitHub</span></a>
              <a v-if="youtubeId(item.youtube)" class="vis-youtube-link" :href="item.youtube" target="_blank" rel="noopener noreferrer">▶ <span>YouTube</span></a>
              <a :href="hw1DetailLink(item.id)" class="vis-detail-link" target="_blank" rel="noopener noreferrer">作品詳情 ↗</a>
            </div>
          </article>
        </div>
        <div v-else-if="slug === 'visualization' && ai === 1" class="vis-groups-grid vis-featured-grid">
          <article v-for="item in visHW2Featured" :key="item.id" class="vis-group-card glass-card" :style="{'--card-accent':item.color}">
            <div class="vis-group-cover" aria-hidden="true"><span class="cover-year">115-1 · 2026 · HW2</span><span class="cover-symbol">{{ item.symbol }}</span><span class="cover-topic">{{ item.category }}</span></div>
            <div class="vis-group-index">優秀作業 · TOP SELECTED {{ String(item.id).padStart(2,'0') }}</div>
            <h3><a class="vis-card-primary-link" :href="hw2DetailLink(item.id)" target="_blank" rel="noopener noreferrer">{{ item.title }} <span aria-hidden="true">↗</span></a></h3>
            <p class="vis-group-members">{{ item.members }}</p>
            <p>{{ item.description }}</p>
            <div class="vis-group-links">
              <a v-if="item.url" class="vis-icon-link" :href="item.url" target="_blank" rel="noopener noreferrer" aria-label="新分頁開啟互動網頁">↗ <span>互動網頁</span></a>
              <a v-if="item.github" class="vis-github-link" :href="item.github" target="_blank" rel="noopener noreferrer">⌘ <span>GitHub</span></a>
              <a v-if="youtubeId(item.youtube)" class="vis-youtube-link" :href="item.youtube" target="_blank" rel="noopener noreferrer">▶ <span>YouTube</span></a>
              <a :href="hw2DetailLink(item.id)" class="vis-detail-link" target="_blank" rel="noopener noreferrer">作品詳情 ↗</a>
            </div>
          </article>
        </div>
        <div v-else-if="slug === 'visualization' && ai === 2" class="vis-groups-grid">
          <article v-for="item in visHW3Groups" :key="item.group" class="vis-group-card glass-card" :style="{'--card-accent':item.color}">
            <div class="vis-group-cover" aria-hidden="true"><span class="cover-year">115-1 · 2026</span><span class="cover-symbol">{{ item.symbol || "◈" }}</span><span class="cover-topic">{{ item.category || "VISUAL ANALYTICS" }}</span></div><div class="vis-group-index">第 {{ item.group }} 組 · 2026 HW3</div>
            <h3><a class="vis-card-primary-link" :href="groupDetailLink(item.group)" target="_blank" rel="noopener noreferrer" :aria-label="`新視窗開啟第 ${item.group} 組作品詳情`">{{ item.title }} <span aria-hidden="true">↗</span></a></h3>
            <p class="vis-group-members">{{ item.members }}</p>
            <p>{{ item.description }}</p>
            <div class="vis-group-links"><a class="vis-icon-link" :href="item.url" target="_blank" rel="noopener noreferrer" :aria-label="`開啟第 ${item.group} 組互動網頁`" title="開啟互動網頁"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3h7v7M21 3l-10 10"/><path d="M21 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7"/></svg><span>互動網頁</span></a><a v-if="youtubeId(item.youtube)" class="vis-youtube-link" :href="item.youtube" target="_blank" rel="noopener noreferrer" :aria-label="`新視窗開啟第 ${item.group} 組 YouTube 展示影片`" title="觀看 YouTube 展示影片"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.4 3.7-6.4 3.7Z"/></svg><span>YouTube 影片</span></a><a :href="groupDetailLink(item.group)" class="vis-detail-link" target="_blank" rel="noopener noreferrer">作品詳情 ↗</a></div>
          </article>
        </div>
        <div v-else-if="slug === 'unity' && [0, 1, 2, 3, 4, 5].includes(ai)" class="unity-hw2-grid">
          <article v-for="item in (ai === 0 ? unityHW2Videos : ai === 1 ? unityHW3Videos : ai === 2 ? unityHW4Videos : ai === 3 ? unityHW5Videos : ai === 4 ? unityHW6Videos : unityHW7Videos)" :key="item.id" class="unity-video-card glass-card">
            <div class="unity-card-heading"><span class="unity-card-number">TOP SELECTED {{ String(item.id).padStart(2,'0') }}</span><span class="unity-card-label">{{ ai === 0 ? "UNITY 2D GAME · FEATURED" : ai === 1 ? "UNITY FORTUNE WHEEL · FEATURED" : ai === 2 ? "UNITY DIRECTOR & UI · FEATURED" : ai === 3 ? "POKÉMON STYLE SCENE · FEATURED" : ai === 4 ? "UNITY LEVEL DESIGN · FEATURED" : "UNITY HW7 · FEATURED" }}</span></div>
            <h3>{{ item.title }}</h3>
            <p class="unity-student-line"><strong>學生姓名：</strong>{{ item.studentName || '待補資料' }}</p>
            <p class="unity-student-line"><strong>學號：</strong>{{ item.studentId || '待補資料' }}</p>
            <div class="video-frame"><iframe :src="'https://www.youtube-nocookie.com/embed/'+youtubeId(item.youtube)" :title="item.title + (ai === 0 ? ' · Unity 2D 遊戲展示' : ai === 1 ? ' · Unity 占卜輪盤展示' : ai === 2 ? ' · Unity 飛行器物件及 UI 展示' : ai === 3 ? ' · Unity 寶可夢風格場景建立展示' : ai === 4 ? ' · Unity 關卡設計展示' : ' · Unity 作業七展示')" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <a class="unity-video-link" :href="item.youtube" target="_blank" rel="noopener noreferrer" :aria-label="item.title+' 在 YouTube 觀看'">▶ 在 YouTube 開啟 <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <div v-else class="media-grid"><article v-for="(video,i) in a.videos" :key="i" class="media-card glass-card"><h3>影片 {{i+1}} / YouTube Video {{i+1}}</h3><div class="video-frame"><iframe v-if="youtubeId(video)" :src="'https://www.youtube-nocookie.com/embed/'+youtubeId(video)" :title="`${a.title} 影片 ${i+1}`" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div v-else class="media-placeholder"><span class="placeholder-icon">▶</span><strong>影片預留位置</strong><small>尚未設定 YouTube 影片</small></div></div></article></div>
      
        <CourseSectionNav :sections="navSections" :index="ai" location="bottom" />
</section>
      <section class="course-section" id="final-projects" :class="['course-section--nav', { 'course-section--tinted': (course.assignments || []).length % 2 === 1 }]" data-course-nav="final">
        <CourseSectionNav :sections="navSections" :index="course.assignments.length" location="top" /><div class="course-section-title"><span class="color-marker">★</span><div><span class="eyebrow">FINAL PROJECT</span><h2>{{ slug === 'unity' ? '期末專案 · Final Project' : slug === 'visualization' ? '期末專案 · Final Project' : slug === 'visualization' ? '期末專案 · 六組作品展示' : '期末專案 · 10 組影片展示' }}</h2></div></div>
        <UnityFinal2026 v-if="slug === 'unity'" :existing="course.finalProjects" />
        <VisFinal2026 v-else-if="slug === 'visualization'" :existing="course.finalProjects" />
        <div v-else class="media-grid"><article v-for="item in course.finalProjects" :key="item.group" class="media-card glass-card"><h3>第 {{item.group}} 組 <span v-if="item.title">· {{item.title}}</span></h3><div class="video-frame"><iframe v-if="youtubeId(item.youtube)" :src="'https://www.youtube-nocookie.com/embed/'+youtubeId(item.youtube)" :title="`第 ${item.group} 組期末專案`" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div v-else class="media-placeholder"><span class="placeholder-icon">▶</span><strong>YouTube 作品影片</strong><small>Group {{String(item.group).padStart(2,'0')}} · 待更新</small></div></div></article></div>
      
        <CourseSectionNav :sections="navSections" :index="course.assignments.length" location="bottom" />
</section>
    </template>
    <template v-if="course.galleries && (slug !== 'hci' || selectedYear === 2026)"><section v-for="(gallery,gi) in course.galleries" :key="gallery.id" class="course-section" :id="gallery.id" :class="['course-section--nav', { 'course-section--tinted': gi % 2 === 1 }]" data-course-nav="gallery">
        <CourseSectionNav :sections="navSections" :index="gi" location="top" /><div class="course-section-title"><span class="color-marker">✦</span><div><span class="eyebrow">STUDENT PROTOTYPES</span><h2>{{gallery.title}}</h2></div></div><!-- HCI_LOFI_2026_VERIFIED: show all ten group cards, not original placeholders -->
<div v-if="slug === 'hci' && gallery.id === 'lowfi'" class="hci-lofi-grid">
  <article v-for="item in hciLowfi2026" :key="item.group" class="hci-lofi-card glass-card" :style="{'--hci-accent':item.color}">
    <div class="hci-lofi-preview"><img :src="assetPath(item.image)" :alt="'第'+item.group+'組 '+item.title+' 低擬真原型照片'" loading="lazy"></div>
    <div class="hci-lofi-card-body">
      <span class="hci-lofi-tag">2026 · LOW-FI PROTOTYPE · GROUP {{ String(item.group).padStart(2,'0') }}</span>
      <h3>{{item.title}}</h3>
      <p>{{item.description}}</p>
      <p class="hci-lofi-muted"><strong>組員：</strong><template v-if="item.members.length">{{ item.members.map(m=>m.name+'（'+m.id+'）').join('、') }}</template><span v-else>姓名與學號待確認</span></p>
      <div v-if="item.slides" class="hci-lofi-actions"><a class="hci-lofi-action" :href="item.slides" target="_blank" rel="noopener noreferrer" :aria-label="'另開第'+item.group+'組投影片'">▣ 查看 Low-fi 投影片 ↗</a></div>
      <p v-else class="hci-lofi-missing">投影片連結待補</p>
      <p v-if="item.note" class="hci-lofi-note">{{item.note}}</p>
    </div>
  </article>
</div>
<!-- HCI_HIFI_2026_GALLERY: final slides and videos use Low-fi titles/members -->
<div v-else-if="slug === 'hci' && gallery.id === 'hifi'" class="hci-hifi-grid">
  <article v-for="item in hciHifi2026" :key="item.group" class="hci-hifi-card glass-card" :style="{'--hci-accent':item.color}">
    <div class="hci-hifi-body">
      <span class="hci-hifi-tag">2026 · HI-FI PROTOTYPE · GROUP {{ String(item.group).padStart(2,'0') }}</span>
      <h3>{{ item.title }}</h3>
      <div class="hci-hifi-member-list"><strong>組員：</strong><template v-if="item.members && item.members.length"><span v-for="(member,index) in item.members" :key="index">{{ member.id }} {{ member.name }}</span></template><span v-else>組員資料待補</span></div>
      <div class="hci-hifi-frame">
        <iframe v-if="youtubeId(item.youtube)" :src="'https://www.youtube-nocookie.com/embed/'+youtubeId(item.youtube)" :title="'第'+item.group+'組 '+item.title+' Hi-fi Prototype Demo'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <div v-else class="hci-hifi-empty">期末 Demo 影片待補</div>
      </div>
      <div class="hci-hifi-links">
        <a v-if="item.slides" class="hci-hifi-link" :href="item.slides" target="_blank" rel="noopener noreferrer" :aria-label="'開啟第'+item.group+'組 Hi-fi 期末簡報'">▣ 期末簡報 ↗</a>
        <a v-if="item.youtube" class="hci-hifi-link" :href="item.youtube" target="_blank" rel="noopener noreferrer" :aria-label="'開啟第'+item.group+'組 YouTube Demo'">▶ YouTube ↗</a>
        <span v-if="!item.slides && !item.youtube" class="hci-hifi-pending">期末簡報與影片待補</span>
      </div>
    </div>
  </article>
</div>

<div v-else class="media-grid"><article v-for="item in gallery.items" :key="item.group" class="media-card glass-card"><h3>第 {{item.group}} 組 <span v-if="item.title">· {{item.title}}</span></h3><div class="image-frame"><img v-if="item.image" :src="assetPath(item.image)" :alt="item.title||`第 ${item.group} 組作品`" loading="lazy"/><div v-else class="media-placeholder"><span class="placeholder-icon">▧</span><strong>Prototype 作品圖片</strong><small>Group {{String(item.group).padStart(2,'0')}} · 待更新</small></div></div><p v-if="item.description">{{item.description}}</p></article></div>
        <CourseSectionNav :sections="navSections" :index="gi" location="bottom" />
</section></template>
    <div class="course-end"><a class="btn primary" href="#teaching">← 返回所有課程</a></div>
    </template>
  </div>
</template>
<script setup>
import CourseSectionNav from './CourseSectionNav.vue'
import '../course-section-navigation.css'
import VisFinal2026 from './VisFinal2026.vue'
import { computed, ref } from 'vue'
import UnityFinal2026 from './UnityFinal2026.vue'
import '../course-showcase.css'
import '../hci-lowfi.css'
import { hciLowfi2026 } from '../hciLowfi2026'
import { hciHifi2026 } from '../hciHifi2026'
import '../hci-hifi.css'
import { courseContent, visHW3Groups, visHW1Featured, visHW2Featured, unityHW2Videos, unityHW3Videos, unityHW4Videos, unityHW5Videos, unityHW6Videos } from '../courseContent'
import { unityHW7Videos } from '../unityHW7Videos'
const props=defineProps({slug:{type:String,required:true}})
const course=computed(()=>courseContent[props.slug])
const selectedYear=ref(null)
// COURSE_NAVIGATION_2026_V3
const navSections = computed(() => {
  if (props.slug === 'hci') return (course.value?.galleries || []).map(g => ({ id: g.id, label: g.id === 'lowfi' ? '期中 Low-fi' : g.id === 'hifi' ? '期末 Hi-fi' : g.title }))
  return [...(course.value?.assignments || []).map((a,i) => ({ id: 'assignment-' + (i+1), label: a.title.split(' · ')[0] })), { id: 'final-projects', label: '期末專案' }]
})
function jumpToCourseSection(id) { const section=document.getElementById(id); if(section) section.scrollIntoView({ behavior:'smooth', block:'start' }); }
const siteBase=import.meta.env.BASE_URL
const params=new URLSearchParams(window.location.search)
const hw1Param=params.get('hw1')
const hw1Number=hw1Param===null?NaN:Number(hw1Param)
const isVISHW1Detail=computed(()=>props.slug==='visualization' && Number.isInteger(hw1Number) && hw1Number>=1 && hw1Number<=3)
const groupParam=params.get('hw3')
const groupNumber=groupParam===null?NaN:Number(groupParam)
const isVISGroupDetail=computed(()=>props.slug==='visualization' && Number.isInteger(groupNumber) && groupNumber>=1 && groupNumber<=7)
const hw2Param=params.get('hw2')
const hw2Number=hw2Param===null?NaN:Number(hw2Param)
const isVISHW2Detail=computed(()=>props.slug==='visualization' && Number.isInteger(hw2Number) && hw2Number>=1 && hw2Number<=3)
const selectedGroup=computed(()=>isVISHW1Detail.value ? visHW1Featured.find(item=>item.id===hw1Number) : isVISHW2Detail.value ? visHW2Featured.find(item=>item.id===hw2Number) : visHW3Groups.find(item=>item.group===groupNumber))
function hw2DetailLink(id){return `${siteBase}?hw2=${id}#/course/visualization`}
function hw1DetailLink(id){return `${siteBase}?hw1=${id}#/course/visualization`}
function groupDetailLink(group){return `${siteBase}?hw3=${group}#/course/visualization`}
function youtubeId(value){if(!value)return '';const s=String(value).trim();if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;try{const u=new URL(s);if(!['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com','youtube-nocookie.com','youtu.be','www.youtu.be'].includes(u.hostname))return '';const id=u.hostname.includes('youtu.be')?u.pathname.slice(1).split('/')[0]:u.pathname.startsWith('/shorts/')||u.pathname.startsWith('/embed/')?u.pathname.split('/')[2]:u.searchParams.get('v');return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:''}catch{return ''}}
function assetPath(path){if(/^(https?:)?\/\//.test(path))return path;return import.meta.env.BASE_URL+path.replace(/^\//,'')}
</script>

