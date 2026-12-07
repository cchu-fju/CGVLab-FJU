# CGV Lab — 2026 資料分析與視覺化 HW3 七組卡片更新

此 ZIP 是針對 `https://github.com/cchu-fju/CGVLab-FJU` 既有 Vue 3 + Vite 專案的**增量更新**；不包含 `.git`。不能將 ZIP 解壓縮後直接當成 Git repository。

## 內容
- `src/components/CourseDetail.vue`：2026 年按鈕展開課程；HW3 七張作品卡片；點卡片標題另開作品詳情視窗；互動網頁的外連圖示；已知 YouTube 連結。
- `src/courseContent.js`：七組學生作品標題、組員、簡介、網頁連結與已提供的影片；其餘 Unity、HCI 和期末空白欄位保留。
- `src/course-showcase.css`：七組作品的彩色封面、卡片網格、放大字體、hover/focus；並由 Vue script import，避免 Vite 先前的 style src 路徑問題。
- `APPLY-UPDATE.cmd`：若尚未 Clone，會在目錄不存在時自動 Clone；若資料夾存在但缺 `.git`，會停止並提示先備份；複製三個更新檔並執行 npm install / build。
- `PUBLISH-UPDATE.cmd`：在建置成功後，只提交上述三個檔案並 Push。

## Windows 依序操作
1. 如果 `C:\Users\admin\CGVLab-FJU` 是 ZIP 解壓縮出來的資料夾，且 `git status` 顯示 `not a git repository`，請先將它改名為 `CGVLab-FJU-backup`，避免遺失其中資料。
2. 開啟 CMD：

```bat
cd /d C:\Users\admin
git clone https://github.com/cchu-fju/CGVLab-FJU.git C:\Users\admin\CGVLab-FJU
```

若資料夾已有正常 Git clone，略過這步。
3. 將本 ZIP 解壓至 Downloads 中任意資料夾，**不要**解壓在 `CGVLab-FJU` 的根目錄造成巢狀資料夾。
4. 雙擊（或 CMD 執行）`APPLY-UPDATE.cmd`，確認 `npm run build` 成功。
5. 執行 `PUBLISH-UPDATE.cmd`；若需要 GitHub 驗證，按畫面完成授權。
6. GitHub Actions: https://github.com/cchu-fju/CGVLab-FJU/actions
7. 正式頁面: https://cchu-fju.github.io/CGVLab-FJU/#/course/visualization

注意：本更新不會自動替您連線 GitHub 或操作電腦，必須在本機執行腳本。互動網站由學生自行託管；不直接以 iframe 內嵌其他網站，以免被第三方的 frame policy 阻擋。
