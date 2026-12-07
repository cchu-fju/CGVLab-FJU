# CGV Lab 2026 VIS HW3 — YouTube 卡片更新

本版沿用前版的七張卡片（非條列式）。七組均有「互動網頁」與「作品詳情」，下列六組再提供紅色 YouTube 影片圖示：

| 組別 | YouTube |
|---|---|
| G01 | https://youtu.be/gzYY9xtc0DM |
| G02 | 附件未提供有效連結，不顯示 YouTube 按鈕 |
| G03 | https://youtu.be/bDVYgbCdQ2Q |
| G04 | https://youtu.be/Il6D8KFJ1k4 |
| G05 | https://youtu.be/fwSzICPFxTQ |
| G06 | https://youtu.be/b0Ih_nIsWgQ |
| G07 | https://youtu.be/H7Kj_BwIDEA |

修改 `src/courseContent.js` 的 `visHW3Groups[].youtube` 可補上影片；有連結時才顯示卡片 YouTube 按鈕，作品詳情頁也會內嵌影片。

## 套用方式（Windows CMD）

1. 確認 `C:\Users\admin\CGVLab-FJU` 是從 GitHub clone 下來的專案（內含 `.git`）；若沒有，先在其他位置備份原資料夾，再執行 `git clone https://github.com/cchu-fju/CGVLab-FJU.git C:\Users\admin\CGVLab-FJU`。
2. 解壓縮本 ZIP，雙擊 `APPLY-UPDATE.cmd`（它會複製三個檔案並測試 `npm run build`）。
3. 建置成功後執行 `PUBLISH-UPDATE.cmd`，或在 CMD 依序輸入 `git add -A`、`git commit -m "Show HW3 YouTube links on cards"`、`git push origin main`。
4. 到 https://github.com/cchu-fju/CGVLab-FJU/actions 檢查部署。

**注意：** 舊版已有七組 YouTube 資料，本次新增的重點是直接在每張作品卡片顯示影片入口。
