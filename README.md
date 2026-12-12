# Molris 默瑞思 — 展示版

`npm run build:pages` 產生的靜態網站，可以直接放上 GitHub Pages。
15 個頁面，全部是前端靜態檔，不需要後端。

## 放上 GitHub Pages

1. 在 GitHub 開一個新的 repo（公開），名稱隨意。
2. 在這個資料夾裡：

   ```bash
   git init
   git add -A
   git commit -m "Molris 展示版"
   git branch -M main
   git remote add origin https://github.com/<帳號>/<repo>.git
   git push -u origin main
   ```

3. repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，
   分支 `main`、資料夾 `/ (root)`，按 Save。

一兩分鐘後網站會出現在 `https://<帳號>.github.io/<repo>/`。

### repo 名稱不用先決定

資源是用相對路徑建置的，路由的 basename 由前端在瀏覽器裡自己回推，
所以 repo 叫什麼、放在哪一層都不用重建。

**唯一的例外**：repo 名稱剛好是 `<帳號>.github.io`（網站在網域根目錄）時，
把 `404.html` 裡的 `pathSegmentsToKeep` 從 `1` 改成 `0`。

## 這裡面的檔案

| 檔案 | 作用 |
|---|---|
| `index.html` | 進入點。head 裡多了一段把網址從 `/?/msa` 還原成 `/msa` 的程式 |
| `404.html` | GitHub Pages 沒有伺服器端轉址，直接開 `/msa` 或重新整理會吃到 404。這份把網址暫存進 query string 再跳回首頁，由 index.html 還原——使用者只會看到網址列閃一下 |
| `.nojekyll` | 不放的話 Pages 會跑 Jekyll，底線開頭的檔案會被吃掉 |
| `assets/` | 打包後的 JS、CSS、圖片、3D 資料 |
| `files/` | 網站上可下載的檔案 |

### 關於 `files/reference-library.csv`（43 MB）

參考文獻庫的完整資料，是 /modeling 頁「下載完整文獻庫」按鈕的目標。
GitHub 單檔上限 100 MB，推得上去，但會讓 clone 變慢。
不想帶著它的話直接刪掉即可——只有那一個下載按鈕會失效，其他頁面都不受影響。

## 重新產生

這是建置產物，不是原始碼。要改內容請回原專案改，然後重跑：

```bash
npm run build:pages
```

產物會直接覆蓋這個資料夾，但 `.git` 保留——版本紀錄與 remote 都不會動，
GitHub Desktop 會顯示變更，commit + push 即可，不用重新 clone 或搬檔案。

放在別的位置的話用參數指定：`npm run build:pages -- "<資料夾路徑>"`
