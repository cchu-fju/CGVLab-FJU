# CGV Lab 學生作品姓名／學號去識別化更新

此檔以先前「HW2 優秀作業更新」的 `src/courseContent.js` 為基礎，保留 HW1（三張）、HW2（三張）與 HW3（七張）共 13 張作品卡片資料、作品連結及 YouTube。只更改 `members` 中的公開顯示姓名和學號：中文姓名以 `O` 取代中間字；九碼學號以 `OOO` 取代第 4–6 碼。英語姓名顯示為遮蔽形式。

**提醒**：GitHub、GitHub Pages、YouTube 網址仍含部分學生姓名／學號，為了避免連結失效，原網址不更動。這是「網站顯示文字」的去識別化，不代表外部連結及原始資料也已匿名。詳情頁沿用同一資料來源，因此可同步遮蔽。

## 安裝（Windows CMD）

1. 下載 ZIP 並解壓縮；先備份本機 `C:\Users\admin\CGVLab-FJU\src\courseContent.js`。
2. 將 ZIP 中 `src/courseContent.js` 複製到 `C:\Users\admin\CGVLab-FJU\src\courseContent.js` 覆蓋。
3. 於 CMD 逐行執行：

```bat
cd /d C:\Users\admin\CGVLab-FJU
git status
npm run build
git add src/courseContent.js
git commit -m "Mask student names and IDs in VIS showcase"
git push origin main
```

GitHub Actions: https://github.com/cchu-fju/CGVLab-FJU/actions

**注意**：若您在前一版更新之後手動新增了其他學生資料，覆蓋前請比對差異；此檔以先前 HW2 更新 ZIP 為底稿。
