<template>
  <MistBackground />
  <header class="topbar">
    <a class="brand" href="#home" aria-label="CGV Lab Home"><span class="brand-mark">CGV<span> / </span></span><span class="brand-text"><strong>電腦圖學與視覺化實驗室</strong><small>Computer Graphics and Visualization Lab</small></span></a>
    <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="site-nav" @click="menuOpen=!menuOpen">{{ menuOpen ? 'Close ✕' : 'Menu ☰' }}</button>
    <nav id="site-nav" :class="{open:menuOpen}" aria-label="Primary navigation"><a v-for="item in nav" :key="item.id" :href="'#'+item.id" @click="menuOpen=false">{{ item.name }}</a></nav>
  </header>
  <main v-if="courseSlug" class="course-main"><CourseDetail :key="courseSlug" :slug="courseSlug" /></main>
  <main v-else>
    <!-- CGV_HOME_SECTION_NAV_V2_2026 -->
<section id="home" class="hero container">
<div class="hero-copy">
        <div class="eyebrow">FU JEN CATHOLIC UNIVERSITY · 輔仁大學資訊工程學系</div>
        <div class="hero-sign">Research with clarity, imagination &amp; impact.</div>
        <h1>電腦圖學與<br/><em>視覺化實驗室</em></h1>
        <p class="lead">Computer Graphics and Visualization Lab <strong>(CGV)</strong></p>
        <p>We bring together computer graphics, information visualization, human–computer interaction, AI and digital twins to design interactive experiences that turn complex data into understanding.</p>
        <div class="tagline"><span>Computer Graphics</span><span>Visual Analytics</span><span>Human–AI Interaction</span><span>Teaching</span><span>Digital Twin</span></div>
        <div class="actions"><a class="btn primary" href="#research">Explore Research <span>↗</span></a><a class="btn outline" href="#teaching">Teaching &amp; Courses →</a></div>
      </div>
      <div class="hero-photo"><img :src="profileUrl" alt="Watercolor-style academic illustration of Prof. Chen-Chi Hu"/><div class="photo-caption"><strong>胡臻騏 · Chen-Chi Hu</strong><small>Principal Investigator · Assistant Professor</small></div></div>
      <a class="scroll-hint" href="#research">SCROLL TO EXPLORE <span>↓</span></a>

      <nav class="home-section-bottom-nav" aria-label="首頁區塊下方導覽"><a class="home-nav-button home-nav-next" href="#research">↓ Research</a><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
    <section id="research" class="section section-blue">
      <nav class="home-section-prev-nav" aria-label="研究領域上一區導覽"><a class="home-nav-button home-nav-prev" href="#home">↑ Home</a></nav>

<div class="container"><div class="section-head"><span class="eyebrow">01 / RESEARCH</span><h2>Research Areas <span>研究領域</span></h2><p>Where visual computing, human-centered design and intelligent systems meet.</p></div>
      <div class="research-grid"><article v-for="r in research" :key="r.id" class="glass-card research-card" :style="{'--accent':r.color}"><span class="research-code">{{r.id}}</span><h3>{{r.title}}</h3><p>{{r.desc}}</p></article></div>
      <p class="application-note">研究計畫目前申請中，暫不公開計畫列表與詳細內容。</p>
      <div class="panel"><div class="panel-head"><div><span class="eyebrow">INTERACTIVE VISUAL ANALYTICS</span><h3>Research Connections · 研究關聯網絡</h3></div><span>D3.js force-directed network · drag the nodes</span></div><ResearchGraph/></div>
    </div>
      <div class="home-compute-link"><a href="https://140.136.149.50/" target="_blank" rel="noopener noreferrer" aria-label="開啟實驗室共用算力資源平台（新視窗）"><span class="home-compute-icon" aria-hidden="true">⌘</span><span><strong>實驗室共用算力資源</strong><small>CGV Lab Shared Computing Platform</small></span><span aria-hidden="true">↗</span></a></div>

      <nav class="home-section-bottom-nav" aria-label="研究領域區塊下方導覽"><a class="home-nav-button home-nav-next" href="#publications">↓ Publications</a><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
    <section id="publications" class="section section-green">
      <nav class="home-section-prev-nav" aria-label="學術著作上一區導覽"><a class="home-nav-button home-nav-prev" href="#research">↑ Research</a></nav>

<div class="container"><div class="section-head"><span class="eyebrow">02 / PUBLICATIONS</span><h2>Publications <span>學術著作</span></h2><p>Selected research works. Explore the publication years or filter the paper list.</p></div>
      <div class="panel"><div class="panel-head"><h3>Publication Timeline</h3><span>Selected records · D3.js</span></div><PublicationChart/></div>
      <div class="filters"><label>Research area <select v-model="filter"><option value="all">All topics</option><option v-for="r in research" :key="r.id" :value="r.id">{{r.title}}</option></select></label><label>Search <input v-model="query" placeholder="Search title or venue" /></label></div>
      <div class="paper-list"><a v-for="p in filtered" :key="p.title" :id="'publication-paper-'+papers.indexOf(p)" class="paper" :href="p.url" target="_blank" rel="noopener noreferrer"><span class="paper-year">{{p.year}}</span><div><h3>{{p.title}}</h3><p>{{p.venue}} <span class="pill">{{p.type}}</span></p></div><span class="paper-arrow">↗</span></a><p v-if="!filtered.length">No matching publications.</p></div>
      <a class="external" href="https://dblp.org/pid/150/8066.html" target="_blank" rel="noopener noreferrer">Browse the complete DBLP profile ↗</a>
    </div>

      <nav class="home-section-bottom-nav" aria-label="學術著作區塊下方導覽"><a class="home-nav-button home-nav-next" href="#teaching">↓ Teaching</a><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
    <section id="teaching" class="section section-yellow">
      <nav class="home-section-prev-nav" aria-label="教學課程上一區導覽"><a class="home-nav-button home-nav-prev" href="#publications">↑ Publications</a></nav>

<div class="container"><div class="section-head"><span class="eyebrow">03 / TEACHING</span><h2>Teaching <span>教學與課程</span></h2><p>Courses connecting theoretical foundations with hands-on projects, visualization design and interactive systems.</p></div>
      <div class="teaching-intro glass-card"><div><span class="eyebrow">TEACHING PHILOSOPHY</span><h3>Learn by building, exploring and explaining.</h3></div><p>Through project-based learning and iterative prototyping, students connect computing concepts to real applications. Courses are presented for reference; current offerings and syllabi follow the university's official announcements.</p></div>
      <div class="course-grid"><article class="glass-card course-card" v-for="course in courses" :key="course.code" :style="{'--card-accent':course.color}"><div class="course-top"><span>{{course.code}}</span><span class="course-icon">{{course.icon}}</span></div><h3>{{course.en}}</h3><h4>{{course.zh}}</h4><p>{{course.description}}</p><div class="course-tags"><span v-for="tag in course.tags" :key="tag">{{tag}}</span></div><a v-if="course.slug" class="course-link" :href="'#/course/'+course.slug">查看課程作品與作業 →</a></article></div>
      <div class="teaching-footer"><span>Student projects may be featured here with student consent.</span><a href="https://csie2.fju.edu.tw/teacher/317" target="_blank" rel="noopener noreferrer">University faculty profile ↗</a></div>
    </div>

      <nav class="home-section-bottom-nav" aria-label="教學課程區塊下方導覽"><a class="home-nav-button home-nav-next" href="#members">↓ Members</a><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
    <section id="members" class="section section-purple">
      <nav class="home-section-prev-nav" aria-label="研究團隊上一區導覽"><a class="home-nav-button home-nav-prev" href="#teaching">↑ Teaching</a></nav>

<div class="container"><div class="section-head"><span class="eyebrow">04 / MEMBERS</span><h2>People <span>研究團隊</span></h2></div><div class="member glass-card"><img :src="profileUrl" alt="Illustration of Chen-Chi Hu"/><div><span class="eyebrow">PRINCIPAL INVESTIGATOR</span><h3>Chen-Chi Hu · 胡臻騏</h3><p>Assistant Professor · Department of Computer Science and Information Engineering, Fu Jen Catholic University</p><p>Ph.D., Computer Science · National Chengchi University</p><div class="member-links"><a href="https://csie2.fju.edu.tw/teacher/317" target="_blank" rel="noopener noreferrer">Faculty Profile ↗</a><a href="https://dblp.org/pid/150/8066.html" target="_blank" rel="noopener noreferrer">DBLP ↗</a></div></div></div><p class="members-note">Student members and alumni can be added as their information is confirmed.</p></div>

      <nav class="home-section-bottom-nav" aria-label="研究團隊區塊下方導覽"><a class="home-nav-button home-nav-next" href="#contact">↓ Contact</a><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
    <section id="contact" class="section contact-section section-red">
      <nav class="home-section-prev-nav" aria-label="聯絡資訊上一區導覽"><a class="home-nav-button home-nav-prev" href="#members">↑ Members</a></nav>

<div class="container"><span class="eyebrow">05 / CONTACT</span><h2>Let's Collaborate.</h2><p>Research collaboration, student projects and academic exchange are welcome.</p><div class="contact-grid"><div><strong>Lab</strong><p>Computer Graphics and Visualization Lab (CGV)<br/>電腦圖學與視覺化實驗室</p></div><div><strong>Institution</strong><p>Department of Computer Science and Information Engineering<br/>Fu Jen Catholic University · Taiwan</p></div><div><strong>Contact</strong><p><a href="mailto:cchu@csie.fju.edu.tw">cchu@csie.fju.edu.tw</a><br/>Office: SF627 · Ext. 3701</p></div></div></div>

      <nav class="home-section-bottom-nav" aria-label="聯絡資訊區塊下方導覽"><span class="home-nav-finished">已是最後一區</span><a class="home-nav-button home-nav-top" href="#home">↑ Top</a></nav>
</section>
  </main>
  <footer><div class="container footer-inner"><span>© {{new Date().getFullYear()}} CGV Lab · Fu Jen Catholic University</span><span>Vue 3 · D3.js · Animated Atmospheric UI</span></div></footer>
  <button type="button" class="motion-switch" :aria-pressed="!motionEnabled" @click="motionEnabled=!motionEnabled">{{motionEnabled?'雲霧流動中 · 暫停動畫':'動畫已暫停 · 恢復流動'}}</button>
</template>
<script setup>
import {ref,computed,watch,onMounted,onUnmounted,nextTick} from 'vue'
import MistBackground from './components/MistBackground.vue'
import ResearchGraph from './components/ResearchGraph.vue'
import PublicationChart from './components/PublicationChart.vue'
import CourseDetail from './components/CourseDetail.vue'
import './home-section-navigation-v2.css'

import {research,papers,courses} from './data'
const profileUrl=import.meta.env.BASE_URL+'profile.jpg'
const nav=[{id:'home',name:'Home'},{id:'research',name:'Research'},{id:'publications',name:'Publications'},{id:'teaching',name:'Teaching'},{id:'members',name:'Members'},{id:'contact',name:'Contact'}]
const filter=ref('all'),query=ref(''),menuOpen=ref(false),motionEnabled=ref(true)
let revealObserver=null
function setReveals(){
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  revealObserver?.disconnect()
  revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver?.unobserve(entry.target)}})},{threshold:.08})
  document.querySelectorAll('.section-head,.research-card,.panel,.course-card,.member').forEach(el=>{el.classList.add('reveal-ready');revealObserver.observe(el)})
}
const courseSlug=ref('')
function syncRoute(){const match=location.hash.match(/^#\/course\/(unity|visualization|hci)$/);courseSlug.value=match?match[1]:'';if(match)window.scrollTo({top:0,behavior:'instant'})}
onMounted(()=>{syncRoute();window.addEventListener('hashchange',syncRoute);window.addEventListener('cgv-publications-jump-to-year',handlePublicationYearJump);nextTick(setReveals)})
onUnmounted(()=>{window.removeEventListener('hashchange',syncRoute);window.removeEventListener('cgv-publications-jump-to-year',handlePublicationYearJump);revealObserver?.disconnect()})
watch(courseSlug,()=>nextTick(setReveals))
// CGV_PUBLICATION_YEAR_JUMP_2026: the D3 year marker scrolls to the first listed paper of that year.
function handlePublicationYearJump(event) {
  const year=Number(event.detail?.year)
  if (!Number.isFinite(year)) return
  const index=papers.findIndex(p=>Number(p.year)===year)
  if (index<0) return
  // Ensure the first matching paper is visible even if search/topic filters were active.
  filter.value='all'
  query.value=''
  nextTick(()=>{
    const el=document.getElementById('publication-paper-'+index)
    if (!el) return
    el.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})
    el.classList.add('publication-jump-highlight')
    window.setTimeout(()=>el.classList.remove('publication-jump-highlight'),2100)
  })
}
const filtered=computed(()=>papers.filter(p=>(filter.value==='all'||p.tags.includes(filter.value))&&`${p.title} ${p.venue}`.toLowerCase().includes(query.value.toLowerCase())))
onMounted(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)motionEnabled.value=false})
watch(motionEnabled,v=>document.documentElement.classList.toggle('motion-paused',!v),{immediate:true})
</script>
