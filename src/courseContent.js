// 編輯此檔即可更新 YouTube 連結與學生作品，不需要修改 Vue 元件。
// YouTube 接受完整 watch / youtu.be / shorts / embed 網址，或 11 碼影片 ID。
// 未填寫時顯示預留位置，不會載入第三方 iframe。
const threeVideos = () => Array.from({ length: 3 }, () => '')
const tenProjects = () => Array.from({ length: 10 }, (_, i) => ({ group: i + 1, title: '', youtube: '' }))
const tenImages = () => Array.from({ length: 10 }, (_, i) => ({ group: i + 1, title: '', image: '', description: '' }))

export const courseContent = {
  unity: {
    title: 'Unity 3D 虛擬實境應用', subtitle: 'Unity 3D Virtual Reality Applications', color: '#3279c4',
    intro: '點選 2026 年份後，展示作業二至八及期末專案。作業二為 2D 遊戲、作業三為占卜輪盤、作業四為導演飛行器物件及 UI、作業五為寶可夢風格場景建立，作業六為關卡設計，均設有 Top Selected 影片卡片。',
    assignments: Array.from({ length: 7 }, (_, i) => ({ title: i === 0 ? '作業二 · HW2｜2D 遊戲' : i === 1 ? '作業三 · HW3｜占卜輪盤' : i === 2 ? '作業四 · HW4｜導演飛行器物件及 UI' : i === 3 ? '作業五 · HW5｜寶可夢風格場景建立' : i === 4 ? '作業六 · HW6｜關卡設計' : i === 5 ? '作業七 · HW7｜Top Selected' : `作業 ${i + 2} · HW${i + 2}`, description: i === 0 ? 'Top Selected｜六份 Unity 與 C# 2D 遊戲精選作品，點選影片即可播放。' : i === 1 ? 'Top Selected｜六份占卜輪盤精選作品，含一般 YouTube 影片與 Shorts。' : i === 2 ? 'Top Selected｜飛行器物件、導演鏡頭及 UI 設計展示。' : i === 3 ? 'Top Selected｜寶可夢風格場景建立的 Unity 作品。' : i === 4 ? 'Top Selected｜關卡設計作品，附 YouTube 影片及去識別化學生資料。' : i === 5 ? 'Top Selected｜六份作業七精選作品，附 YouTube 影片及去識別化學生資料。' : '', videos: threeVideos() })),
    finalProjects: tenProjects()
  },
  visualization: {
    title: '資料分析與視覺化', subtitle: 'Data Analysis and Visualization', color: '#159b79',
    intro: '點選 2026 年份展開作業一至三：HW1 與 HW2 各收錄三份優秀視覺化作品卡片，HW3 展示七組新聞視覺化互動網站；期末專案保留 10 組影片欄位。',
    assignments: Array.from({ length: 3 }, (_, i) => ({ title: i === 2 ? '作業三 · HW3｜新聞資料視覺化（七組互動作品）' : i === 1 ? '作業二 · HW2｜互動視覺化（三份優秀作品）' : `作業 ${i + 1} · HW${i + 1}`, description: '', videos: threeVideos() })),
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


// Unity 2026 · HW2 2D Game · Top Selected
// 姓名中間字及學號中間三碼以 O 遮蔽；影片排列依使用者指定 work01–work06。
// 外部 YouTube 網址仍可透露身分資訊；本站僅對顯示欄位去識別化。
export const unityHW2Videos = [
  { id: 1, title: 'Top Selected 01 · 2D 遊戲', studentName: '董O彤', studentId: '414OOO351', youtube: 'https://www.youtube.com/watch?v=3CQoHfLvPxg' },
  { id: 2, title: 'Top Selected 02 · 2D 遊戲', studentName: '劉O昇', studentId: '412OOO462', youtube: 'https://www.youtube.com/watch?v=FsVkyHK1I68' },
  { id: 3, title: 'Top Selected 03 · 2D 遊戲', studentName: '何O瑤', studentId: '412OOO484', youtube: 'https://www.youtube.com/watch?v=bKOsY28V6rc' },
  { id: 4, title: 'Top Selected 04 · 2D 遊戲', studentName: '陳O宇', studentId: '413OOO522', youtube: 'https://www.youtube.com/watch?v=Ax15bLNvo7c' },
  { id: 5, title: 'Top Selected 05 · 2D 遊戲', studentName: '陳O宥', studentId: '414OOO228', youtube: 'https://www.youtube.com/watch?v=RZ-zY6nfZGs' },
  { id: 6, title: 'Top Selected 06 · 2D 遊戲', studentName: '陳O元', studentId: '414OOO498', youtube: 'https://www.youtube.com/watch?v=aWOb91MaHeU' }
]


// Unity 2026 · HW3 占卜輪盤 · Top Selected
// 依使用者提供的截圖順序與六筆 YouTube 連結一一對應。
// 姓名中間字、學號中間三碼以大寫 O 遮蔽；原始 YouTube URL 不變。
export const unityHW3Videos = [
  { id: 1, title: 'Top Selected 01 · 占卜輪盤', studentName: '何O瑤', studentId: '412OOO484', youtube: 'https://www.youtube.com/watch?v=GxHfc-PjpYE' },
  { id: 2, title: 'Top Selected 02 · 占卜輪盤', studentName: '陳O宇', studentId: '413OOO522', youtube: 'https://www.youtube.com/watch?v=2UumiYeylv8' },
  { id: 3, title: 'Top Selected 03 · 占卜輪盤', studentName: '王O鋒', studentId: '414OOO278', youtube: 'https://www.youtube.com/watch?v=8VG984vwVPk' },
  { id: 4, title: 'Top Selected 04 · 占卜輪盤', studentName: '吳O晟', studentId: '414OOO515', youtube: 'https://www.youtube.com/shorts/7gDUuHbrD2s' },
  { id: 5, title: 'Top Selected 05 · 占卜輪盤', studentName: '董O彤', studentId: '414OOO351', youtube: 'https://www.youtube.com/watch?v=urjCxNOXjpA' },
  { id: 6, title: 'Top Selected 06 · 占卜輪盤', studentName: '王O靜', studentId: '414OOO363', youtube: 'https://www.youtube.com/shorts/kdimfuwfop0' }
]


// Unity 2026 · HW4 導演飛行器物件及 UI · Top Selected
// 作品編號依使用者提供的截圖順序與六個 YouTube 網址對應。
// 學號姓名僅在本站顯示欄位遮蔽；影片頁的公開資訊不受此遮蔽影響。
export const unityHW4Videos = [
  { id: 1, title: 'Top Selected 01 · 導演飛行器物件及 UI', studentName: '李O蓁', studentId: '414OOO589', youtube: 'https://www.youtube.com/watch?v=1X0IWibiyEw' },
  { id: 2, title: 'Top Selected 02 · 導演飛行器物件及 UI', studentName: '黃O芯', studentId: '414OOO210', youtube: 'https://www.youtube.com/watch?v=ZMXp6Ff31Gg' },
  { id: 3, title: 'Top Selected 03 · 導演飛行器物件及 UI', studentName: '董O彤', studentId: '414OOO351', youtube: 'https://www.youtube.com/watch?v=TygZAOsDD7A' },
  { id: 4, title: 'Top Selected 04 · 導演飛行器物件及 UI', studentName: '劉O齊', studentId: '414OOO430', youtube: 'https://www.youtube.com/watch?v=e6WTyaSD-vs' },
  { id: 5, title: 'Top Selected 05 · 導演飛行器物件及 UI', studentName: '尚O妃', studentId: 'F15OOO011', youtube: 'https://www.youtube.com/watch?v=P1qIo1lqpV4' },
  { id: 6, title: 'Top Selected 06 · 導演飛行器物件及 UI', studentName: '萬O語', studentId: 'F15OOO011', youtube: 'https://www.youtube.com/watch?v=NsC1WdRk28E' }
]



// Unity 2026 · HW5 寶可夢風格場景建立 · Top Selected
// 順序依課程提供之六名學生與六支 YouTube 影片；站內顯示姓名及學號已遮蔽。
export const unityHW5Videos = [
  { id: 1, title: 'Top Selected 01 · 寶可夢風格場景建立', studentName: '高O皓', studentId: '412OOO620', youtube: 'https://www.youtube.com/watch?v=xZ31KMJVzdw' },
  { id: 2, title: 'Top Selected 02 · 寶可夢風格場景建立', studentName: '何O瑤', studentId: '412OOO484', youtube: 'https://www.youtube.com/watch?v=p_F-tgneyy8' },
  { id: 3, title: 'Top Selected 03 · 寶可夢風格場景建立', studentName: '陳O珊', studentId: '412OOO141', youtube: 'https://www.youtube.com/watch?v=POhNyAFynoM' },
  { id: 4, title: 'Top Selected 04 · 寶可夢風格場景建立', studentName: '顏O庭', studentId: '414OOO026', youtube: 'https://www.youtube.com/watch?v=GjKnwwMyZYQ' },
  { id: 5, title: 'Top Selected 05 · 寶可夢風格場景建立', studentName: '高O晴', studentId: '414OOO246', youtube: 'https://www.youtube.com/watch?v=8GlsghHmHFk' },
  { id: 6, title: 'Top Selected 06 · 寶可夢風格場景建立', studentName: '董O彤', studentId: '414OOO351', youtube: 'https://www.youtube.com/watch?v=xEjvCoGNLBY' }
]

// Unity 2026 · 作業六 HW6 · Top Selected
// 依使用者提供的六位學生順序配對 YouTube；學號與姓名使用與 HW2～HW4 相同的遮蔽規則。
// 作業六正式主題名稱：關卡設計。
export const unityHW6Videos = [
  { id: 1, title: 'Top Selected 01 · 關卡設計', studentName: '劉O昇', studentId: '412OOO462', youtube: 'https://www.youtube.com/watch?v=HD2Kt1-dUbQ' },
  { id: 2, title: 'Top Selected 02 · 關卡設計', studentName: '何O瑤', studentId: '412OOO484', youtube: 'https://www.youtube.com/watch?v=IqAvxpD6HIA' },
  { id: 3, title: 'Top Selected 03 · 關卡設計', studentName: '李O蓁', studentId: '414OOO589', youtube: 'https://www.youtube.com/watch?v=MdL2qAVSggU' },
  { id: 4, title: 'Top Selected 04 · 關卡設計', studentName: '黃O芯', studentId: '414OOO210', youtube: 'https://www.youtube.com/watch?v=abLfCuX3UCk' },
  { id: 5, title: 'Top Selected 05 · 關卡設計', studentName: '歐O涵', studentId: '414OOO624', youtube: 'https://www.youtube.com/watch?v=CRZ7cnShYeo' },
  { id: 6, title: 'Top Selected 06 · 關卡設計', studentName: '尚O妃', studentId: 'F15OOO011', youtube: 'https://www.youtube.com/watch?v=mGydaexTjbM' }
]

// 115-1 資料分析與視覺化應用 · 2026 作業三（新聞視覺化）七組作品。
// 標題、組員與介紹依學生繳交的書面報告整理；URL 為學生提供的 GitHub Pages。
// 如需更正題目／組員／影片，僅須修改以下資料，不必變更 Vue 元件。
export const visHW3Groups = [
  {
    group: 1, symbol: '◉', category: 'SOCIAL MEDIA', color: '#3279c4',
    title: '台北大洋流：車掃熱度與社群互動視覺化',
    subtitle: 'News Visualization · Scrollytelling and Social Media',
    members: '嚴O亞、張O富、陳O璇',
    description: '透過台北市地圖、貼文泡泡與時間序列，重新設計車掃活動的社群討論與互動資訊。',
    url: 'https://victorien1963.github.io/1151VIS-HW3-415085047-YEN-TING-YA-415085011-CHANG-KAI-FU-410262690-CHEN-YU-HSUAN/',
    youtube: 'https://youtu.be/gzYY9xtc0DM'
  },
  {
    group: 2, symbol: '▥', category: 'ELECTION DATA', color: '#159b79',
    title: '2026 美國期中選舉：席次變化與歷史比較',
    subtitle: 'Vue 3 + D3.js · Election Results Visualization',
    members: '曾O哲、曾O宇、沈O哲',
    description: '以席次方格、歷史折線、比較長條及州別地圖呈現學生整理的選舉資料與互動探索。',
    url: 'https://irving0522.github.io/1151VIS-HW3-414085208-TsengChenChe/',
    youtube: ''
  },
  {
    group: 3, symbol: '◌', category: 'PUBLIC POLICY', color: '#d5a12d',
    title: '少子高齡化與民生補助視覺化分析',
    subtitle: 'Social Welfare · Demographics and Policy',
    members: '吳O臣、黃O霖、張O筠',
    description: '比較社福議題聲量、各縣市人口結構與補助情形，結合時間折線及互動氣泡散布圖。',
    url: 'https://kong0422.github.io/1151VIS-HW3-G03/',
    youtube: 'https://youtu.be/bDVYgbCdQ2Q'
  },
  {
    group: 4, symbol: '↗', category: 'AI ECONOMICS', color: '#925bc8',
    title: '每 1 美元算力費用，Anthropic 對應多少營收？',
    subtitle: 'AI Economics · Financial Data Redesign',
    members: '陳O穎（415OOO023）',
    description: '重新繪製算力及基礎設施費用與營收的季度比值，提供區間比較、尺度切換與資料解讀。',
    url: 'https://liying-c.github.io/1151VIS-HW3-415085023-LiYingCHEN/',
    youtube: 'https://youtu.be/Il6D8KFJ1k4'
  },
  {
    group: 5, symbol: '◈', category: 'DEMOGRAPHICS', color: '#d35b65',
    title: '從少子化到家貓首超家犬：台灣正邁向貓島？',
    subtitle: 'Interactive Maps · Demographics and Pets',
    members: '謝O璋、黃O祐、陳O榮',
    description: '比較新生兒與家犬、家貓數量，以動態調色盤、臺灣地圖與趨勢圖探索變化。',
    url: 'https://acsdqscv951478.github.io/1151VIS-HW3-414085179-HsiehYuanChang/',
    youtube: 'https://youtu.be/fwSzICPFxTQ'
  },
  {
    group: 6, symbol: '⌁', category: 'HOUSING', color: '#3a9cbb',
    title: '六都房價走勢與購屋負擔',
    subtitle: 'Housing Prices · Trends and Affordability',
    members: '高O凱、呂O祺、姚O智',
    description: '透過價格指數折線、房價所得比排名與啞鈴圖比較六都住宅市場及購屋負擔。',
    url: 'https://s051692011.github.io/1151VIS-HW3/',
    youtube: 'https://youtu.be/b0Ih_nIsWgQ'
  },
  {
    group: 7, symbol: '▦', category: 'URBAN MOBILITY', color: '#b76a4a',
    title: '出了捷運，哪裡借不到車？YouBike 晨間缺車分析',
    subtitle: 'Public Bicycle Availability · Interactive News',
    members: 'Y****** C***（414OOO105）',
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
    members: '張O富（415OOO011）',
    description: '使用教育部校務資訊公開資料，比較大專校院招生規模、106–114 學年度新生註冊率及公私立差異。透過互動散佈圖、時間折線與 60% 關注參考線進行探索。',
    url: 'https://powerkaifu.github.io/1151VIS-HW1-415085011-CHANG-KAI-FU/',
    github: 'https://github.com/powerkaifu/1151VIS-HW1-415085011-CHANG-KAI-FU',
    youtube: 'https://youtu.be/h4qLvrDxdoE'
  },
  {
    id: 2, symbol: '⌁', category: 'DEMOGRAPHIC TRENDS', color: '#159b79',
    title: '臺灣少子化與高齡化：長期趨勢視覺化',
    subtitle: '出生數、老年人口比例與連動折線圖',
    members: '曾O哲（414OOO208）',
    description: '整合內政部出生數與人口年齡結構資料，以兩張上下連動的時間序列圖呈現出生數下降及高齡化趨勢，並標示 2025 年跨越 20% 超高齡社會門檻。',
    url: '',
    github: 'https://github.com/Irving0522/1151VIS-HW1-414085208-TsengChenChe',
    youtube: ''
  },
  {
    id: 3, symbol: '✿', category: 'SCENT ATLAS', color: '#925bc8',
    title: '香氣圖譜：品牌香氣元素視覺化',
    subtitle: '10 個品牌 × 50 款香水 × 14 類香氣元素',
    members: '嚴O亞（415OOO047）',
    description: '蒐集十個品牌共五十款香水的香氣描述，以 D3.js 點陣圖比較品牌與香氣類別；圓點面積表示提及款數，點選後顯示香水明細與資料來源。',
    url: 'https://victorien1963.github.io/1151VIS-HW1-415085047-YEN-TING-YA/',
    github: 'https://github.com/victorien1963/1151VIS-HW1-415085047-YEN-TING-YA',
    youtube: ''
  }
]


// 2026 年度 HW2 優秀作業，依學生原始 PDF 說明與 PDF 超連結整理。
// 三位作者皆有線上展示、GitHub 專案與 YouTube 影片。
export const visHW2Featured = [
  {
    id: 1, symbol: '◉', category: 'HIGHER EDUCATION', color: '#3279c4',
    title: '臺灣大專校院新生註冊率互動視覺化分析',
    subtitle: '跨年度散佈圖與趨勢圖雙向聯動',
    members: '張O富（415OOO011）',
    description: '以教育部校務資訊公開平臺 106–114 學年度資料為基礎，透過招生名額與註冊率散佈圖、九年趨勢折線及 KPI 互動篩選，觀察公私立大專校院差異。支援縮放、平移、搜尋及跨圖選取。',
    url: 'https://powerkaifu.github.io/1151VIS-HW2-415085011-CHANG-KAI-FU/',
    github: 'https://github.com/powerkaifu/1151VIS-HW2-415085011-CHANG-KAI-FU',
    youtube: 'https://youtu.be/Wb4iHk4teng'
  },
  {
    id: 2, symbol: '♫', category: 'MUSIC SEPARATION', color: '#159b79',
    title: 'SiSEC 2018 音樂分離評測結果的互動探索',
    subtitle: '多視圖協同、MDS、優勢圖與曲目熱圖',
    members: '陳O穎（415OOO023）',
    description: '整理 SiSEC 2018 MUS 的 31 個分離系統與 50 首測試曲評測結果，提供 SDR／SIR／SAR／ISR 指標切換、MDS 方法地圖、Hasse diagram、勝率矩陣、曲目熱圖與逐秒時間線的連動分析。',
    url: 'https://liying-c.github.io/1151VIS-HW2-415085023-LiYingCHEN/',
    github: 'https://github.com/liying-c/1151VIS-HW2-415085023-LiYingCHEN',
    youtube: 'https://www.youtube.com/watch?v=jRY7O2JwRWo'
  },
  {
    id: 3, symbol: '↗', category: 'FORMULA 1', color: '#925bc8',
    title: 'F1 正賽動態視覺化：進站前後的車手差距變化',
    subtitle: '2024 Monza · 整場差距圖、3D 回放及車速曲線',
    members: '嚴O亞（415OOO047）',
    description: '以 2024 年義大利站完賽前三名 Leclerc、Piastri 與 Norris 為比較對象，結合 D3.js 差距與車速圖、進站事件標記和 Three.js 3D 賽道回放。點擊或框選圈段可查看車手進站前後的動態。',
    url: 'https://victorien1963.github.io/1151VIS-HW2-415085047-YEN-TING-YA/',
    github: 'https://github.com/victorien1963/1151VIS-HW2-415085047-YEN-TING-YA',
    youtube: 'https://youtu.be/sObMDqkssig'
  }
]
