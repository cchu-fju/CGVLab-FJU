# 2026 資料分析與視覺化 HW1 優秀作業卡片增量更新

本套件以既有 `CGVLab-FJU` 的 `src/courseContent.js`、`src/components/CourseDetail.vue`、`src/course-showcase.css` 為基礎；**保留 HW3 七組作品與原有 YouTube 連結**。

更新內容：在 Teaching → 資料分析與視覺化 → 2026 → 作業一（HW1）放入三張作品卡片，並提供作品詳情（新分頁）、互動網站、GitHub；YouTube 僅於附件提供正式連結時顯示。

- 張凱富：臺灣大專校院新生註冊率視覺化；互動網站、GitHub、YouTube（附件 PDF 連結）。
- 曾辰哲：臺灣少子化與高齡化；GitHub。附件無明確展示與 YouTube 網址，不猜測。
- 嚴庭亞：香氣圖譜；互動網站、GitHub。附件無 YouTube 網址，不猜測。

## 上傳

1. 確認本機 `C:\Users\admin\CGVLab-FJU` 是 `git clone` 的專案。若已存在正確 Git 專案，無須再次 Clone。
2. 解壓縮本 ZIP，將其中 `src` 資料夾**內容**覆蓋到 `C:\Users\admin\CGVLab-FJU\src`（保留 `.git`）。
3. 在 CMD 逐行執行：

```bat
cd /d "C:\Users\admin\CGVLab-FJU"
git status
npm install
npm run build
```

4. 建置成功後：

```bat
git add -A
git commit -m "Add 2026 VIS HW1 featured student cards"
git push origin main
```

5. 在 `https://github.com/cchu-fju/CGVLab-FJU/actions` 看部署，再開啟 `https://cchu-fju.github.io/CGVLab-FJU/#/course/visualization`。

**注意：** 本 ZIP 只更新三個課程相關檔案，其他網頁不變。不要將整份 ZIP 直接解壓覆蓋到錯誤的子資料夾。若網站上現有 `courseContent.js` 比前一次 YouTube 版更新更晚、包含額外修改，請先比對再覆蓋。
