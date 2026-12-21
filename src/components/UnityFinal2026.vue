<script setup>
import { computed } from 'vue'
const props = defineProps({existing:{type:Array,default:()=>[]}})
const updates = [
{group:2,youtube:'https://youtu.be/Vj9dk7Ik9yI',slides:'https://docs.google.com/presentation/d/1r-_cBrwQa2Alj6oBoTv4503cjIe3lZdD_y9QVRA0GQg/edit',github:'https://github.com/Helckerio/VR_final',game:'https://drive.google.com/file/d/18cKilkFnhyQ7thHzeRU7CG3ZqX8PqHNh/view?usp=drive_link',label:'APK 下載'},
{group:4,title:'Zombie',video:'https://drive.google.com/file/d/1MuPZsKKmvX6clfBv6rOkswsmiv58ydk6/view?usp=sharing',slides:'https://canva.link/rqjr8pxebwdx4yy',github:'https://github.com/Markchang522/Zombie.git'},
{group:6,youtube:'https://youtu.be/BiE3hrB8ubk',slides:'https://docs.google.com/presentation/d/1iJD2_qMbrJV0UmNydgiK3ZrsV5jMbWwl/edit?usp=sharing&ouid=112778455596649424748&rtpof=true&sd=true',github:'https://github.com/chengyou1126/1151VR-Unity-final-project',game:'https://drive.google.com/file/d/1GCG9_SKGMHB7OiTtz7eMdz0qpRxxWjkX/view?usp=sharing',label:'遊戲下載'},
{group:7,title:'Unity 3D VR 期末專案',youtube:'https://youtu.be/GjPVsC35T-Y',slides:'https://canva.link/zzl9z5tamvdrimz',github:'https://github.com/ADqua39520/doomday3D/tree/final',game:'https://drive.google.com/file/d/1KuYakodgoWIcREyNHfaCQlfyeLyRs58J/view?usp=sharing',label:'遊戲下載'},
{group:8,title:'Under The Seal',youtube:'https://youtu.be/A1MI5CV2oJA?si=25QfnFpLpFN_D27R',slides:'https://docs.google.com/presentation/d/1cIh0jMX9QxNlXghpi7ZGqODyD0Rll5t2/edit?usp=drive_link&ouid=106574080869858907937&rtpof=true&sd=true',github:'https://github.com/GxDoDoxG/UnderTheSeal.git',game:'https://drive.google.com/drive/folders/1Odr4WchOVUd7uQMee8uK0yJK5nWD4ydM?usp=sharing',label:'Windows 遊戲專案'},
{group:9,youtube:'https://youtu.be/s2oADpwQyMM',slides:'https://canva.link/j1xkddy8tacvur0',github:'https://github.com/Shan11111111/1151VR-FinalProject'},
{group:11,title:'Just a Normal Baby',youtube:'https://youtu.be/hE9YA1_PCdI',slides:'https://canva.link/kqtex5f65r4lysy',github:'https://github.com/li07777/Final',game:'https://drive.google.com/file/d/15SbUbunsfFuUOvK0B4MF1sMLd_JoeZ8w/view?usp=sharing',label:'Windows 遊戲下載與操作說明'},
{group:14,youtube:'https://youtu.be/5pZdiwJrDH0?si=0eLtNCuKvENtGlNm',slides:'https://canva.link/g65adqc9t13fg7e',github:'https://github.com/cheese91383/Sushi-Master',game:'https://drive.google.com/drive/folders/1lqI3UYdj-pLqQTAbcLB7iNdhqMoLjcfm?usp=sharing',label:'雲端檔案'}]
const groups=computed(()=>{const m=new Map(props.existing.map(x=>[Number(x.group),x]));for(const x of updates)m.set(x.group,{...m.get(x.group),...x});return [...m.values()].filter(x=>x.youtube || x.video || x.github || x.slides || x.game).sort((a,b)=>a.group-b.group)})
function videoId(s){if(!s)return '';if(/^[\w-]{11}$/.test(s))return s;try{const u=new URL(s);const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.split('/')[2];return /^[\w-]{11}$/.test(id||'')?id:''}catch{return ''}}
function googleDrivePreview(s){if(!s)return '';const m=s.match(/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)\//);return m?'https://drive.google.com/file/d/'+m[1]+'/preview':''}
const colors=['#377fc8','#24a37d','#d9aa37','#9364c5','#d95462']
</script>
<template>
<div class="media-grid"><article v-for="(item,i) in groups" :key="item.group" class="media-card glass-card" :style="{borderTop:'5px solid '+colors[i%5]}">
<span class="eyebrow">2026 · FINAL PROJECT</span><h3>G{{item.group}} <span v-if="item.title">· {{item.title}}</span></h3>
<div class="video-frame"><iframe v-if="videoId(item.youtube)" :src="'https://www.youtube-nocookie.com/embed/'+videoId(item.youtube)" :title="'G'+item.group+' Demo'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><iframe v-else-if="googleDrivePreview(item.video)" :src="googleDrivePreview(item.video)" :title="'G'+item.group+' Demo (Google Drive)'" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe><div v-else class="media-placeholder">作品影片待更新</div></div>
<div class="final-links"><a v-if="videoId(item.youtube)" :href="'https://youtu.be/'+videoId(item.youtube)" target="_blank" rel="noopener noreferrer">▶ YouTube Demo</a><a v-if="item.video" :href="item.video" target="_blank" rel="noopener noreferrer">▶ Google Drive 影片 ↗</a><a v-if="item.slides" :href="item.slides" target="_blank" rel="noopener noreferrer">▣ 期末簡報 ↗</a><a v-if="item.github" :href="item.github" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a v-if="item.game" :href="item.game" target="_blank" rel="noopener noreferrer">↓ {{item.label || '遊戲下載'}}</a></div>
</article></div>
</template>
<style scoped>.final-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.final-links a{display:inline-block;padding:8px 12px;border:1px solid currentColor;border-radius:6px;font-weight:600;font-size:1rem;text-decoration:none}.final-links a:hover{text-decoration:underline}</style>
