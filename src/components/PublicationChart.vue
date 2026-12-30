<template>
  <div class="pub-wave-wrap">
    <div class="pub-wave-heading"><div><span class="pub-wave-eyebrow">RESEARCH MILESTONES · 學術歷程</span><h4>Research through time</h4></div></div>
    <div ref="scrollArea" class="pub-wave-scroll" aria-label="學術發表流線時間軸，可左右捲動">
      <svg ref="chart" class="pub-wave-svg" role="img" aria-label="依發表年份排列的彩色流線時間軸，每個年份顯示著作篇數" viewBox="0 0 1100 420" preserveAspectRatio="xMidYMid meet">
        <title>CGV Lab Publication Timeline — 彩色流線學術發表時間軸</title>
        <desc>年份節點與發表篇數根據網站選錄論文資料計算，沿彩色波浪狀流線呈現。</desc>
      </svg>
    </div>
    <div v-if="hoverDetails" ref="tooltip" class="pub-wave-tooltip" role="tooltip" :style="tooltipPosition">
      <strong class="pub-wave-tooltip-heading">{{ hoverDetails.year }} · {{ hoverDetails.records.length }} publications</strong>
      <div v-for="(paper, idx) in hoverDetails.records" :key="paper.title + idx" class="pub-wave-tooltip-paper">
        <span class="pub-wave-tooltip-title">{{ paper.title }}</span>
        <small>{{ paper.venue }}<template v-if="paper.type"> · {{ paper.type }}</template></small>
      </div>
      <span class="pub-wave-tooltip-help">Click year to locate publications ↓</span>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as d3 from 'd3'
import { papers } from '../data'
const chart = ref(null)
const scrollArea = ref(null)
const hoverDetails = ref(null)
const tooltipPosition = ref({left:'12px',top:'80px'})
function showDetails(event, row) {
  hoverDetails.value = row
  if (!scrollArea.value) return
  const bounds = scrollArea.value.closest('.pub-wave-wrap').getBoundingClientRect()
  // Place the full bibliography tooltip above the nearest year; avoid the viewport edge.
  const relativeX = event.clientX - bounds.left
  const relativeY = event.clientY - bounds.top
  const maxLeft = Math.max(0, bounds.width - 370)
  tooltipPosition.value = {
    left: Math.max(0, Math.min(maxLeft, relativeX - 80)) + 'px',
    top: Math.max(8, relativeY + 24) + 'px'
  }
}
function hideDetails() { hoverDetails.value = null }
function goToYear(year) {
  hideDetails()
  window.dispatchEvent(new CustomEvent('cgv-publications-jump-to-year', { detail: {year} }))
}
const palette = ['#f3a22a','#f26945','#e94e69','#c04d9b','#8861bc','#29a7be','#66bd95','#a6ba45']
let resizeObserver
function draw() {
  if (!chart.value) return
  const s = d3.select(chart.value)
  s.selectAll('.pub-wave-rendered').remove()
  const root = s.append('g').attr('class','pub-wave-rendered')
  const rows = d3.rollups(papers, records => records, paper => Number(paper.year))
    .map(([year, records]) => ({year, count:records.length, records}))
    .sort((a,b)=>a.year-b.year)
  if (!rows.length) return
  const n=rows.length, x0=72, x1=1028
  const coords = rows.map((r,i)=>({...r, x:x0+(x1-x0)*(n===1?.5:i/(n-1)), y:209+65*Math.sin(i*.96-.7)+25*Math.sin(i*.44+1.1)}))
  // Thick translucent ribbons and superposed hairlines: reference-inspired organic stream (not a data-valued Y axis).
  const line=d3.line().x(d=>d.x).y(d=>d.y).curve(d3.curveCatmullRom.alpha(.62))
  const defs=s.select('defs').empty()?s.insert('defs',':first-child'):s.select('defs')
  defs.selectAll('.pub-wave-gradient').remove()
  const gradient=defs.append('linearGradient').attr('class','pub-wave-gradient').attr('id','pub-wave-gradient-cgv-2026').attr('x1','0%').attr('x2','100%')
  palette.forEach((color,i)=>gradient.append('stop').attr('offset',`${100*i/(palette.length-1)}%`).attr('stop-color',color))
  const mainPath=line(coords)
  const underlay=root.append('g').attr('class','pub-wave-ribbon')
  ;[102,79,57,38].forEach((width,i)=>underlay.append('path').attr('d',mainPath).attr('fill','none').attr('stroke','url(#pub-wave-gradient-cgv-2026)').attr('stroke-width',width).attr('stroke-linecap','round').attr('stroke-linejoin','round').attr('opacity',[.13,.2,.24,.25][i]))
  // Overlapping colored strands, gently displaced to create a flowing-fiber appearance.
  for(let i=0;i<15;i++) {
    const offset=(i-7)*4
    const displaced=coords.map((d,j)=>({x:d.x,y:d.y+offset+Math.sin(j*.74+i*.6)*7}))
    underlay.append('path').attr('d',line(displaced)).attr('fill','none')
      .attr('stroke',palette[i%palette.length]).attr('stroke-width',i%3===0?2.2:1.15)
      .attr('stroke-opacity',i%3===0?.26:.17).attr('stroke-linecap','round')
  }
  const points=root.append('g').attr('class','pub-wave-points')
  coords.forEach((d,i)=>{
    const group=points.append('g').attr('class','pub-wave-point').attr('transform',`translate(${d.x},${d.y})`)
      .attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', `${d.year}: ${d.records.map(p=>`${p.title}, ${p.venue}`).join('; ')}. Click to locate publications.`)
      .style('cursor','pointer')
      .on('mouseenter', event => showDetails(event,d))
      .on('mousemove', event => showDetails(event,d))
      .on('mouseleave', hideDetails)
      .on('focus', event => {
        const node = event.currentTarget.querySelector('circle') || event.currentTarget
        const rect=node.getBoundingClientRect()
        showDetails({clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2},d)
      })
      .on('blur', hideDetails)
      .on('click', () => goToYear(d.year))
      .on('keydown', event => { if(event.key==='Enter' || event.key===' ') {event.preventDefault();goToYear(d.year)} })
    group.append('circle').attr('r',29).attr('fill',palette[Math.round(i*(palette.length-1)/(Math.max(1,n-1)))]).attr('opacity',.17)
    group.append('circle').attr('r',22).attr('fill','#fff').attr('opacity',.96).attr('stroke',palette[Math.round(i*(palette.length-1)/(Math.max(1,n-1)))]).attr('stroke-width',2)
    group.append('text').attr('text-anchor','middle').attr('dominant-baseline','central').attr('fill','#344b64').attr('font-size','15').attr('font-weight','800').text(d.year)
    group.append('title').text(`${d.year}:\n${d.records.map(p=>`${p.title} — ${p.venue}${p.type ? ' ('+p.type+')' : ''}`).join('\n')}`)
    // Alternate above/below for clearer labels, like the reference infographic.
    const above=i%2===0
    const yEnd=above?-74:75
    group.append('path').attr('d',`M0 ${above?-30:30} L0 ${yEnd}`)
      .attr('stroke','#96a6b4').attr('stroke-width',1.5).attr('stroke-dasharray','3,4')
    group.append('circle').attr('cy',yEnd).attr('r',3).attr('fill',palette[i%palette.length])
    group.append('text').attr('y',yEnd+(above?-10:19)).attr('text-anchor','middle')
      .attr('font-size','13').attr('font-weight','700').attr('fill','#40556d')
      .text(`${d.count} ${d.count===1?'paper':'papers'}`)
  })
  // Axis-free: Y position is decorative, not a quantitative representation of publication volume.
}
onMounted(()=>{draw();if(typeof ResizeObserver!=='undefined') {resizeObserver=new ResizeObserver(()=>draw());resizeObserver.observe(chart.value)}})
onBeforeUnmount(()=>resizeObserver?.disconnect())
</script>
<style scoped>
.pub-wave-wrap {width:100%;position:relative;}
.pub-wave-heading {display:flex;justify-content:space-between;align-items:end;gap:14px;padding:3px 6px 0;flex-wrap:wrap;}
.pub-wave-heading h4 {font-size:1.6rem;line-height:1.25;margin:5px 0;color:inherit;}
.pub-wave-eyebrow {font-size:.78rem;letter-spacing:.1em;color:#4d9b94;font-weight:750;}
.pub-wave-note {font-size:.82rem;opacity:.75;max-width:340px;text-align:right;}
.pub-wave-scroll {overflow-x:auto;max-width:100%;scrollbar-width:thin;position:relative;}
.pub-wave-svg {width:100%;min-width:730px;height:auto;display:block;overflow:visible;}
.pub-wave-legend {display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:0 6px 8px;font-size:.82rem;opacity:.82;}
.pub-wave-dot {display:inline-block;width:12px;height:12px;border:2px solid #34a8b4;border-radius:50%;background:white;margin-right:8px;vertical-align:middle;}
@media(max-width:650px){.pub-wave-heading h4{font-size:1.25rem}.pub-wave-note{text-align:left}.pub-wave-svg{min-width:750px}}

/* Interactive bibliography tooltip, dynamically positioned below the hovered year. */
.pub-wave-tooltip{position:absolute;z-index:50;width:min(355px,calc(100% - 16px));max-height:270px;overflow-y:auto;pointer-events:none;padding:13px 15px;border:1px solid rgba(81,145,169,.45);border-radius:12px;background:rgba(252,254,255,.98);color:#233e57;box-shadow:0 12px 35px rgba(23,55,81,.18);font-size:.8rem;}
.pub-wave-tooltip-heading{display:block;margin-bottom:9px;color:#187c87;font-size:.85rem;}
.pub-wave-tooltip-paper{padding:7px 0;border-top:1px solid #e7edf3;line-height:1.35;}
.pub-wave-tooltip-title{font-weight:700;display:block;overflow-wrap:anywhere;}
.pub-wave-tooltip-paper small{display:block;color:#577087;margin-top:3px;}
.pub-wave-tooltip-help{display:block;margin-top:8px;color:#247f9b;font-weight:650;}
.pub-wave-point:focus-visible{outline:2px solid #1f788e;outline-offset:6px;}
</style>
