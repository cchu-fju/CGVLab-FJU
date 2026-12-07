// 編輯此檔即可更新 YouTube 連結與學生作品，不需要修改 Vue 元件。
// YouTube 接受完整 watch / youtu.be / shorts / embed 網址，或 11 碼影片 ID。
// 未填寫時顯示預留位置，不會載入第三方 iframe。
const threeVideos = () => Array.from({ length: 3 }, () => '')
const tenProjects = () => Array.from({ length: 10 }, (_, i) => ({ group: i + 1, title: '', youtube: '' }))
const tenImages = () => Array.from({ length: 10 }, (_, i) => ({ group: i + 1, title: '', image: '', description: '' }))

export const courseContent = {
  unity: {
    title: 'Unity 3D 虛擬實境應用', subtitle: 'Unity 3D Virtual Reality Applications', color: '#3279c4',
    intro: '作業二至作業八，每份作業保留 3 個 YouTube 影片欄位；期末專案另設 10 組影片展示區。',
    assignments: Array.from({ length: 7 }, (_, i) => ({ title: `作業 ${i + 2} · HW${i + 2}`, description: '', videos: threeVideos() })),
    finalProjects: tenProjects()
  },
  visualization: {
    title: '資料分析與視覺化', subtitle: 'Data Analysis and Visualization', color: '#159b79',
    intro: '點選 2026 年份展開作業一至三：HW1 收錄三份優秀視覺化作品卡片，HW3 展示七組新聞視覺化互動網站；期末專案保留 10 組影片欄位。',
    assignments: Array.from({ length: 3 }, (_, i) => ({ title: i === 2 ? '作業三 · HW3｜新聞資料視覺化（七組互動作品）' : `作業 ${i + 1} · HW${i + 1}`, description: '', videos: threeVideos() })),
    finalProjects: tenProjects()
  },
  hci: {
    title: '人機介面與互動設計', subtitle: 'Human–Computer Interaction', color: '#8858c7',
    intro: '期中 Low-fi Prototype 與期末 Hi-fi Prototype，各保留 10 組圖片及說明欄位。',
    galleries: [
      { id: 'lowfi', title: '期中 · Low-fi Prototype', items: tenImages() },
      { id: 'hifi', title: '期末 · Hi-fi Prototype', items: tenImages() }
    ]
  }
}


// 115-1 資料分析與視覺化應用 · 2026 作業三（新聞視覺化）七組作品。
// 標題、組員與介紹依學生繳交的書面報告整理；URL 為學生提供的 GitHub Pages。
// 如需更正題目／組員／影片，僅須修改以下資料，不必變更 Vue 元件。
export const visHW3Groups = [
  {
    group: 1, symbol: '◉', category: 'SOCIAL MEDIA', color: '#3279c4',
    title: '台北大洋流：車掃熱度與社群互動視覺化',
    subtitle: 'News Visualization · Scrollytelling and Social Media',
    members: '嚴庭亞、張凱富、陳予璇',
    description: '透過台北市地圖、貼文泡泡與時間序列，重新設計車掃活動的社群討論與互動資訊。',
    url: 'https://victorien1963.github.io/1151VIS-HW3-415085047-YEN-TING-YA-415085011-CHANG-KAI-FU-410262690-CHEN-YU-HSUAN/',
    youtube: 'https://youtu.be/gzYY9xtc0DM'
  },
  {
    group: 2, symbol: '▥', category: 'ELECTION DATA', color: '#159b79',
    title: '2026 美國期中選舉：席次變化與歷史比較',
    subtitle: 'Vue 3 + D3.js · Election Results Visualization',
    members: '曾辰哲、曾辰宇、沈仲哲',
    description: '以席次方格、歷史折線、比較長條及州別地圖呈現學生整理的選舉資料與互動探索。',
    url: 'https://irving0522.github.io/1151VIS-HW3-414085208-TsengChenChe/',
    youtube: ''
  },
  {
    group: 3, symbol: '◌', category: 'PUBLIC POLICY', color: '#d5a12d',
    title: '少子高齡化與民生補助視覺化分析',
    subtitle: 'Social Welfare · Demographics and Policy',
    members: '吳偉臣、黃宏霖、張亦筠',
    description: '比較社福議題聲量、各縣市人口結構與補助情形，結合時間折線及互動氣泡散布圖。',
    url: 'https://kong0422.github.io/1151VIS-HW3-G03/',
    youtube: 'https://youtu.be/bDVYgbCdQ2Q'
  },
  {
    group: 4, symbol: '↗', category: 'AI ECONOMICS', color: '#925bc8',
    title: '每 1 美元算力費用，Anthropic 對應多少營收？',
    subtitle: 'AI Economics · Financial Data Redesign',
    members: 'LiYing CHEN（415085023）',
    description: '重新繪製算力及基礎設施費用與營收的季度比值，提供區間比較、尺度切換與資料解讀。',
    url: 'https://liying-c.github.io/1151VIS-HW3-415085023-LiYingCHEN/',
    youtube: 'https://youtu.be/Il6D8KFJ1k4'
  },
  {
    group: 5, symbol: '◈', category: 'DEMOGRAPHICS', color: '#d35b65',
    title: '從少子化到家貓首超家犬：台灣正邁向貓島？',
    subtitle: 'Interactive Maps · Demographics and Pets',
    members: '謝源璋、黃浩祐、陳嘉榮',
    description: '比較新生兒與家犬、家貓數量，以動態調色盤、臺灣地圖與趨勢圖探索變化。',
    url: 'https://acsdqscv951478.github.io/1151VIS-HW3-414085179-HsiehYuanChang/',
    youtube: 'https://youtu.be/fwSzICPFxTQ'
  },
  {
    group: 6, symbol: '⌁', category: 'HOUSING', color: '#3a9cbb',
    title: '六都房價走勢與購屋負擔',
    subtitle: 'Housing Prices · Trends and Affordability',
    members: '高聖凱、呂紹祺、姚博智',
    description: '透過價格指數折線、房價所得比排名與啞鈴圖比較六都住宅市場及購屋負擔。',
    url: 'https://s051692011.github.io/1151VIS-HW3/',
    youtube: 'https://youtu.be/b0Ih_nIsWgQ'
  },
  {
    group: 7, symbol: '▦', category: 'URBAN MOBILITY', color: '#b76a4a',
    title: '出了捷運，哪裡借不到車？YouBike 晨間缺車分析',
    subtitle: 'Public Bicycle Availability · Interactive News',
    members: 'YinHsiao Chen（414085105）',
    description: '分析捷運站周邊 YouBike 晨間庫存，以熱圖、站點比較及事件時間軸呈現缺車情況。',
    url: 'https://fju-csie-vis.github.io/1151VIS-HW3-414085105-YinSiaoChen/',
    youtube: 'https://youtu.be/H7Kj_BwIDEA'
  }
]


// 2026 年資料分析與視覺化應用 HW1：三份優秀作業。資料依學生繳交之 PDF/DOCX 整理。
// 若學生尚未提供線上展示或 YouTube，對應欄位保持空字串，網頁不顯示無效按鈕。
export const visHW1Featured = [
  {
    id: 1, symbol: '◉', category: 'HIGHER EDUCATION', color: '#3279c4',
    title: '臺灣大專校院新生註冊率視覺化分析',
    subtitle: '招生規模、註冊率與公私立學校趨勢',
    members: '張凱富（415085011）',
    description: '使用教育部校務資訊公開資料，比較大專校院招生規模、106–114 學年度新生註冊率及公私立差異。透過互動散佈圖、時間折線與 60% 關注參考線進行探索。',
    url: 'https://powerkaifu.github.io/1151VIS-HW1-415085011-CHANG-KAI-FU/',
    github: 'https://github.com/powerkaifu/1151VIS-HW1-415085011-CHANG-KAI-FU',
    youtube: 'https://youtu.be/h4qLvrDxdoE'
  },
  {
    id: 2, symbol: '⌁', category: 'DEMOGRAPHIC TRENDS', color: '#159b79',
    title: '臺灣少子化與高齡化：長期趨勢視覺化',
    subtitle: '出生數、老年人口比例與連動折線圖',
    members: '曾辰哲（414085208）',
    description: '整合內政部出生數與人口年齡結構資料，以兩張上下連動的時間序列圖呈現出生數下降及高齡化趨勢，並標示 2025 年跨越 20% 超高齡社會門檻。',
    url: '',
    github: 'https://github.com/Irving0522/1151VIS-HW1-414085208-TsengChenChe',
    youtube: ''
  },
  {
    id: 3, symbol: '✿', category: 'SCENT ATLAS', color: '#925bc8',
    title: '香氣圖譜：品牌香氣元素視覺化',
    subtitle: '10 個品牌 × 50 款香水 × 14 類香氣元素',
    members: '嚴庭亞（415085047）',
    description: '蒐集十個品牌共五十款香水的香氣描述，以 D3.js 點陣圖比較品牌與香氣類別；圓點面積表示提及款數，點選後顯示香水明細與資料來源。',
    url: 'https://victorien1963.github.io/1151VIS-HW1-415085047-YEN-TING-YA/',
    github: 'https://github.com/victorien1963/1151VIS-HW1-415085047-YEN-TING-YA',
    youtube: ''
  }
]
