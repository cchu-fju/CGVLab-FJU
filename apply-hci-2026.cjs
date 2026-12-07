// Run at CGVLab-FJU repository root: node apply-hci-2026.cjs
const fs=require('node:fs'), path=require('node:path');
const file=path.resolve('src/components/CourseDetail.vue');
if(!fs.existsSync(file)){console.error('ERROR: 請在含 src/components/CourseDetail.vue 的 Repository 根目錄執行。');process.exit(1)}
for(const p of ['src/hciLowfi2026.js','src/hci-lowfi.css','public/student-work/hci/lowfi-2026/g1.webp','public/student-work/hci/lowfi-2026/g9.webp']){
  if(!fs.existsSync(p)){console.error('ERROR: 缺少 '+p+'。請先將 ZIP 內 src、public 複製到 Repository。');process.exit(1)}
}
let s=fs.readFileSync(file,'utf8');
if(s.includes('HCI_LOFI_2026_VERIFIED')){console.log('HCI 2026 更新已存在；略過重複套用。');process.exit(0)}
function swap(a,b,label){if(!s.includes(a)){console.error('ERROR: 找不到「'+label+'」對應原始碼，為避免破壞網站，已停止且沒有寫入檔案。');process.exit(1)}s=s.replace(a,b)}
swap("import '../course-showcase.css'", "import '../course-showcase.css'\nimport '../hci-lowfi.css'\nimport { hciLowfi2026 } from '../hciLowfi2026'",'CSS/import');
swap("slug === 'visualization' || slug === 'unity'", "['visualization','unity','hci'].includes(slug)",'年度切換按鈕');
swap("<template v-if=\"course.galleries\">", "<template v-if=\"course.galleries && (slug !== 'hci' || selectedYear === 2026)\">",'HCI 年度顯示條件');
const begin=s.indexOf('<template v-if="course.galleries &&');
const start=s.indexOf('<div class="media-grid"><article v-for="item in gallery.items"',begin);
const closing='</article></div></section></template>';
const end=s.indexOf(closing,start);
if(start<0||end<0){console.error('ERROR: 未找到原 HCI gallery 區塊，未修改。');process.exit(1)}
const original=s.slice(start,end+closing.length);
const replacement=`<!-- HCI_LOFI_2026_VERIFIED: show all ten group cards, not original placeholders -->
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
` + original.replace('<div class="media-grid">','<div v-else class="media-grid">');
s=s.slice(0,start)+replacement+s.slice(end+closing.length);
fs.copyFileSync(file,file+'.before-hci-2026.bak');
fs.writeFileSync(file,s,'utf8');
console.log('SUCCESS: 已更新 '+file);
console.log('保留原檔備份：'+file+'.before-hci-2026.bak');
console.log('下一步：npm run build；建置成功後再 git add / commit / push。');
