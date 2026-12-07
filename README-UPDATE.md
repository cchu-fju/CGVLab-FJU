# CGV Lab 2026 VIS HW2 三份優秀作業更新

本更新檔以 **HW1 三張優秀作業卡片 + HW3 七張卡片**的既有版本為底稿，僅替換 `src/` 下三個檔案：

- `src/courseContent.js`：新增 `visHW2Featured` 三組作品資料，保留 HW1/HW3。
- `src/components/CourseDetail.vue`：HW2 顯示三張卡片、作品詳情新分頁、網站 / GitHub / YouTube 按鈕。
- `src/course-showcase.css`：保留現有卡片視覺樣式。

## 本機部署（Windows CMD）

先備份目前 Repository 中的三個相同檔案，因為本補丁採先前 HW1/HW3 版本為基礎；若已另外手動修改該三個檔案，請先比較差異。

將 ZIP 的 `src` 資料夾複製到 `C:\Users\admin\CGVLab-FJU\`（不要刪 `.git`），再執行：

```bat
cd /d "C:\Users\admin\CGVLab-FJU"
git status
npm install
npm run build
```

確定 build 成功後：

```bat
git add src/courseContent.js src/components/CourseDetail.vue src/course-showcase.css
git commit -m "Add three featured VIS HW2 project cards"
git push origin main
```

GitHub Actions：https://github.com/cchu-fju/CGVLab-FJU/actions
網站：https://cchu-fju.github.io/CGVLab-FJU/#/course/visualization

## 註記
- 作品資料以使用者提供的三份 HW2 PDF 為準。
- YouTube ID：張凱富 `Wb4iHk4teng`、陳立穎 `jRY7O2JwRWo`、嚴庭亞 `sObMDqkssig`。
- HW2 作品詳情網址使用 `?hw2=1`、`?hw2=2`、`?hw2=3`，相容於既有 hash route。
- 本補丁不修改首頁、雲霧背景、Unity / HCI 或 Vite 設定。
