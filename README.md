# 新建元國際股份有限公司

使用 Hugo Extended 0.145.0 與客製化 Hugo Hero 主題。執行 `hugo server` 可在本機預覽，執行 `hugo --minify` 可建置至 public 目錄。

## 更新內容

- 首頁文案與聯絡資料放在 `content/_index.md`。更換電話時請一併修改 `layouts/partials/footer.html` 的撥號連結。
- 新增實績時，複製 `content/work/1.md` 並改名，照片放在 `static/images/`。範例的 image 路徑從 images 開始。
- category 可填「建築」、「景觀」或「室內」。首頁會按 weight 由小到大顯示前三筆 featured 為 true 的作品。
- 初版的三件案例皆為示意圖。換成已獲授權的實績照片並確認名稱、說明及替代文字後，再把 sample 改為 false。

## 發布

在 GitHub 的 Settings → Pages 選擇 GitHub Actions 作為來源。推送至 main 後，工作流程會建置並發布到 https://newjianyuan.github.io/ 。

主題授權見 themes/hero/LICENSE，字型授權見 static/font-license.txt。
