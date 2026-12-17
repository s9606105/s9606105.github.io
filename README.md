# Ting — 個人網站

一個給 Ting（Architect / Senior Software Engineer）的個人介紹網站。用 Next.js + TypeScript 打造，多頁式、深色系、終端機／藍圖風格，強調系統思維與架構感。

---

## 設計理念

因為 Ting 的角色是「架構師」，網站的視覺語言就圍繞著「系統」「終端機」「藍圖」這幾個意象展開，而不是走一般制式的個人形象網站路線：

- **深色藍圖背景**：全站底色是接近黑色的深藍，疊上一層極淡的網格線（像工程藍圖 / CAD 圖紙），呼應「架構」這個角色。
- **終端機 Hero**：首頁不是一段自我介紹文字，而是一個會逐字打字的終端機視窗，模擬 `whoami`、`role --scope`、`focus --list` 這類指令輸出，符合工程師的閱讀習慣，也比純文字有記憶點。
- **動態網路節點背景**：Hero 區塊背後有一層 Canvas 畫的節點連線動畫，緩慢漂移、彼此靠近時連線 —— 呼應向量檢索 / RAG / 分散式系統的意象，但刻意做得很淡，不搶內容。
- **雙色系**：主色是青綠色（teal，象徵系統/資料），輔色是紫色（violet，象徵 AI/LLM），兩色只在強調處出現，維持畫面乾淨。
- **互動式決策矩陣**：在「MongoDB Document Modeling」這則作品裡，embed vs. reference 的判斷準則被做成可以點擊切換的互動元件，而不是一張死的表格 —— 這是整個網站裡技術含量最高、也最貼合 Ting 實際做過的簡報內容的部分。
- **終端機風格導覽列 + 系統狀態列**：導覽用 `[ about ]` 這種括號樣式標示目前所在頁面；頁尾則做了一條「system status」列（`systems: operational` + 即時時鐘），像是系統儀表板的最下緣。

所有動畫都遵守 `prefers-reduced-motion`：使用者若在系統設定裡開啟「減少動態效果」，打字機效果與背景動畫會直接跳過，改成靜態呈現。

### 頁面分工（2026-07-16 改版）

原本是單頁 + anchor 導覽（多個 tab 其實都指向同一頁），現在改成真的多頁：

- **`/`（首頁）**：只有輕量的 Hero（姓名、職稱、一句話 tagline、終端機動畫、幾個數字）+ 大篇幅的「Work & services」作品／服務展示區。首頁刻意不放詳細自我介紹，把版面留給作品本身，質感由「作品夠多、夠完整」撐起來，而不是靠自我介紹文字。
- **`/about`（關於）**：完整的自我介紹段落 + Leadership 理念 + 完整技術棧 + **Security 區塊**（見下方章節）。
- **`/writing`（文章）**：長文，見下方「Writing 頁面」章節。
- **`/tools`（工具）**：公開的小工具頁，見下方「Tools 頁面」章節。
- **`/chem`（化學平台）**：獨立建置的元素合成研究平台，見下方「Element Synthesis Lab」章節。
- **`/resume`（履歷）**：可列印成 PDF 的單頁履歷，見下方章節。
- **`/contact`（聯絡）**：email / GitHub / LinkedIn / 履歷。
- **404 頁面**：終端機風格的自訂 `not-found.tsx`，不再是 Next.js 預設的白底頁。

`Nav` 和 `Footer` 放在 `src/app/layout.tsx`（root layout）裡，所有頁面共用，不用每頁重複寫。導覽列的高亮邏輯是「比對目前網址是哪一頁」（`usePathname`），不是捲動偵測。

---

## 技術棧

| 用途 | 技術 |
|---|---|
| 框架 | [Next.js 16](https://nextjs.org/)（App Router + Turbopack） |
| 語言 | TypeScript |
| 樣式 | Tailwind CSS v4（CSS-first 設定，寫在 `globals.css` 的 `@theme` 裡，沒有 `tailwind.config.js`） |
| 動畫 | Framer Motion（滾動進場動畫）＋原生 Canvas API（背景節點動畫） |
| 圖示 | lucide-react（一般圖示）＋自製 SVG（GitHub / LinkedIn，因為新版 lucide-react 已移除品牌圖示） |
| 字型 | `next/font/google`：Space Grotesk（標題）、Inter（內文）、JetBrains Mono（終端機／程式碼質感） |
| 文章渲染 | react-markdown + remark-gfm（`/writing` 文章內容用 Markdown 寫，支援表格/刪除線等 GFM 語法） |

---

## 專案結構

```
src/
  app/
    layout.tsx      # 字型、Metadata、Viewport（主題色）、共用 Nav + Footer
    page.tsx         # 首頁：Hero + Work
    about/
      page.tsx        # /about：About + Stack
    writing/
      page.tsx          # /writing：文章列表
      [slug]/
        page.tsx          # /writing/[slug]：單篇文章（Markdown 渲染）
    tools/
      page.tsx            # /tools：ToolsHub
    resume/
      page.tsx            # /resume：可列印成 PDF 的一頁式履歷
    contact/
      page.tsx              # /contact：Contact
    not-found.tsx     # 終端機風格 404 頁
    opengraph-image.png  # 社群分享預覽圖（1200×630 靜態 PNG；改姓名／職稱要重做）
    sitemap.ts           # sitemap.xml（草稿文章排除在外）
    robots.ts            # robots.txt
    icon.svg             # 自訂 favicon
    globals.css       # 設計系統：色彩變數、藍圖網格背景、共用動畫、@media print
  components/
    Nav.tsx            # 頂部導覽列，依目前網址高亮對應頁面
    Hero.tsx            # 首頁終端機打字動畫 + 數字列
    NetworkCanvas.tsx    # 背景節點連線動畫
    About.tsx              # 簡介 + Leadership（/about 用）
    Stack.tsx                # 技術棧 Bento Grid（/about 用）
    Work.tsx                  # 作品／服務展示（首頁用，含 case study 欄位）
    DecisionMatrix.tsx         # Embed vs Reference 互動決策矩陣
    Contact.tsx                  # 聯絡方式（/contact 用）
    Footer.tsx                    # 系統狀態列（即時時鐘）
    BrandIcons.tsx                 # GitHub / LinkedIn 自製 SVG 圖示
    ScrollReveal.tsx                 # 滾動進場動畫包裝元件
    SectionHeading.tsx                # 區塊標題（"01 // work" 樣式）
    MarkdownContent.tsx                # 文章內文的 Markdown 渲染 + 樣式
    Security.tsx                         # 資安設計原則區塊（/about 用）
    Infrastructure.tsx                    # 自架基礎設施區塊（/about 用）
    PrintButton.tsx                       # 履歷頁的「save as PDF」按鈕
    tools/
      ToolsHub.tsx          # 分頁式工具切換器
      CopyButton.tsx         # 共用的「複製到剪貼簿」按鈕
      JsonTool.tsx            # JSON 格式化／驗證
      TimestampTool.tsx        # Unix timestamp 互轉
      Base64Tool.tsx            # Base64 / URL 編解碼
      HashTool.tsx                # SHA-1/256/384/512 雜湊
      UuidTool.tsx                  # UUID 產生器
      JwtTool.tsx                    # JWT 解碼（不驗簽）
      RegexTool.tsx                    # 正規表達式測試器（即時標亮）
      PomodoroTool.tsx                  # 番茄鐘
  lib/
    content.ts    # 全站文案與資料的唯一來源（含 stats、securityPractices、infrastructure、siteUrl）
    writing.ts    # /writing 文章資料（含 Markdown 內文）
    browser-capability.ts  # 判斷瀏覽器 API 是否可用（工具頁用）
scripts/
  check-todos.mjs # 上線前檢查：列出所有未填的 TODO 佔位文字
```

**改文案只需要編輯 `src/lib/content.ts`**，不用碰任何元件程式碼。姓名、職稱、技能、作品描述、聯絡方式全部集中在這一個檔案。

---

## 新增作品／服務

在 `src/lib/content.ts` 的 `work` 陣列裡新增一個物件即可，首頁的 grid 會自動排版：

```ts
{
  tag: "WEB",                          // 卡片左上角的分類標籤
  title: "案子名稱",
  description: "一兩句話描述這個作品/服務在做什麼。",
  stackTags: ["Next.js", "..."],       // 卡片上的技術標籤
  hasMatrix: false,                     // 只有 MongoDB 那則用 true，會多渲染互動矩陣
  url: "https://real-site.example.com", // 有真的網站才加這行
  period: "2025 – Ongoing",             // 選填：時間範圍，只在你真的知道時才填

  // 選填：把這則作品寫成「案例研究」格式（problem → constraints →
  // decision → result），面試官/招募方掃描時比純技術標籤更有說服力。
  // 不加這個欄位的話，卡片就退回顯示純 description。
  caseStudy: {
    problem: "當初遇到的具體問題是什麼。",
    constraints: "有什麼限制條件框住了你的選項（團隊組成、資料隱私、時程...）。",
    decision: "你做了什麼決定、為什麼。",
    result: "TODO: 實際成效——這格永遠不要編數字，沒有真實結果就先留 TODO。",
  },
}
```

**`url` 是刻意做成可選欄位**：有填才會在卡片上顯示「visit site ↗」連結，沒填就完全不會出現任何「前往網站」的字樣或按鈕。目前只有 `/chem/`（站內路徑，顯示「open live demo」）有填；莫力美國學校那則原本連到客戶網站，已**刻意移除**，避免有人去打擾客戶的服務（RetainEDU、VocabQuest 也都沒有公開網址，維持不填）。

**`period` 是新加的（2026-08-27）**：招募方掃描時會找「成長軌跡」，但作品項目原本完全沒有時間資訊——沒人看得出 VaultAgent 是上個月還是三年前的事。現在只有 VaultAgent 和 RetainEDU 填了 `Ongoing`，因為這兩則我能從 repo 實際驗證（VaultAgent phase 5-6 進行中、RetainEDU 開發日誌到第 43 輪仍在跑）；**其他三則維持空白，沒有用推測的日期填滿**。你知道正確時間的話直接補上就會顯示。

**`caseStudy.result` 是刻意留白的，但不是每則都空**：VaultAgent 那則的 `result` 已經是真數字（原本是從 VaultAgent 的 README 抄來的實測數字，現已全部拿掉，卡片只保留功能與技術棧）；RetainEDU 那則寫了真實的里程碑（「通過 v1 上線就緒度審查」），但正式上線後的使用數據還是 `TODO`；MongoDB 簡報那則因為對話中沒有給過實際成效，維持 `TODO`。原則不變：**沒有真實依據的地方一律留 `TODO`，不會用聽起來合理的數字填空**。

---

## 2026-07-16：從你的專案資料夾灌真實內容

你給了 `C:\Project\MorelyWeb` 和 `C:\Project\VaultAgent` 兩個資料夾之後，我讀了裡面的 `README.md`、`docs/deployment.md` 等文件（**沒有讀 `.env`、沒有讀任何含真實學生/家長資料的檔案**），把作品區從 3 則籠統描述換成 5 則有真實技術細節的案例：

- **VaultAgent** 的 case study 換成真的架構（雙階段檢索、三層 system prompt）。
- 新增 **RetainEDU**——`MorelyWeb/engine/` 底下一套完整的多租戶安親班營運 SaaS（招生 CRM、排課、出勤、成績分析、餐費、簽核制收費），這是這次才發現、之前完全沒出現在網站上的作品，份量其實不輸 VaultAgent。
- 新增 **VocabQuest**——`MorelyWeb/VocabQuest/` 底下的 2.5D 像素小鎮英語單字遊戲，附完整課綱字彙覆蓋率跟三次改版的真實開發歷程。
- 「Course Catalog Page」那則補上它其實是 RetainEDU 的門面這個脈絡。
- `/about` 的技術棧多了 PostgreSQL 跟一個新分類「Platform & Infra」（Flask、Docker）——都是這兩個專案裡真的在用的技術，原本的清單裡沒有。
- `/writing` 的 **Retrieving Safely** 那篇不再只是大綱，直接用 VaultAgent 的真實架構寫成一篇完整草稿（仍標記 `draft: true`，等你過一輪聲音/事實核對再翻成正式發布）。

**刻意沒做的事**：RetainEDU 的內部開發歷程檔（`engine/RETAINEDU.md`）裡有大量真實的功能細節、甚至隱約帶到真實客戶（分校）的營運狀況——網站上只寫了「這個系統做什麼、怎麼做的技術決策」，沒有放任何真實學生/家長/租戶的具體資訊，也沒有寫死「已經有多少付費客戶」這種我無法從文件確認的數字。

---

## Hero 數字列

首頁 Hero 現在多了一排小數字（`src/lib/content.ts` 的 `stats`），用來在第一屏就給面試官/招募方一個具體印象，而不是只有形容詞：

```ts
export const stats = [
  { value: "TODO: e.g. 8+", label: "years in the field" },
  { value: "TODO: e.g. 6", label: "engineers led" },
  { value: "RAG · LLM · Data", label: "focus areas" },
];
```

前兩個是 TODO——我沒有你的真實年資/帶團隊人數，寧可先顯示 TODO 提醒你填，也不要編一個看起來合理的數字掛在履歷等級的頁面上。第三個不是數字但是真的（直接來自你給的技能焦點），所以先填上了。

---

## Writing 頁面

`/writing`（`src/lib/writing.ts`）是一個真的能用的長文系統，不是假的列表——內文是 Markdown，透過 react-markdown 渲染，支援標題/清單/程式碼區塊/表格/連結等格式。目前放了 3 篇 **草稿**（`draft: true`，列表和內文頁都會顯示 DRAFT 標籤），完成度不一：

1. **Embed vs. Reference 決策矩陣** — 大綱 + TODO，還沒有可用的來源資料寫成長文（MongoDB 簡報的細節只在對話裡提過，沒有對應的專案資料夾可讀）
2. **Retrieving Safely** — ✅ 已經是一篇完整草稿，直接用 `VaultAgent/README.md` 的真實架構寫成，只差你過一輪聲音/事實核對
3. **Leading a Mixed-Seniority Team** — 大綱 + TODO，這篇本質是你的個人心法/真實故事，不是任何專案文件能提供的內容

每篇的 `date` 都還是 `TODO: 2026-XX-XX`，發布前記得換成真實日期並把 `draft` 改成 `false`。新增文章只要在 `articles` 陣列裡加一個物件，`/writing/[slug]` 會自動產生對應頁面，不用另外建立路由。

---

## Infrastructure 區塊（`/about`）

**這是這輪最重要的新增。** 你自架整套基礎設施這件事，原本網站上一個字都沒提——但它其實是你身上最難造假、也最少人有的資產。

另外，你做過 Kubernetes 的實作與評測（內容不公開，所以不放在這個 repo）。

`src/lib/content.ts` 的 `infrastructure` 定義四點：自架 Gitea、本地推論叢集（Mac mini M4 跑 oMLX、64GB 主機跑 Docker/ETL/BGE-M3 向量化、開發 oMLX → 生產 vLLM）、完整服務層（PostgreSQL / Redis / MinIO / Milvus，Docker Compose + 反向代理）、以及「這個網站是例外」——它是純靜態、發佈在 GitHub Pages，背後沒有任何伺服器。

**為什麼這段值得寫**：你的招牌是「資料不外流的架構」，而自架環境是這個主張唯一的實證——它證明「不能呼叫第三方 API」對你是**真的解過的問題**，不是規格書上的一句話。它同時跟 `/about` 的資安區塊、VaultAgent 的離線優先設計互相佐證，三者是同一個故事。

順便解決了 GitHub 空帳號的尷尬：與其把 Gitea 當成需要遮掩的弱點，不如正面寫成技術選擇——「我自架 Git，因為我的工作預設就是資料不外流」。

**刻意不寫的東西**：內容全部停在「跑什麼、為什麼」的層級，**沒有任何 IP、port、內部主機名或網路拓撲**。這類資訊屬於私人 runbook——寫上公開網頁只會把一個加分區塊變成攻擊面。程式碼註解裡有寫明這個界線，免得日後有人「補充細節」時越線。

---

## Security 區塊（`/about`）

**這是這次補的最大缺口。** Cybersecurity 一直列在你的 focus 清單跟技術棧裡，但五則作品沒有一則明確扣回資安——對資深面試官來說，這種「講的和做的對不上」是很容易被抓的。

現在 `/about` 底部多了一個 Security 區塊（`src/lib/content.ts` 的 `securityPractices`），用六條**具體機制**取代「我懂資安」這種標籤：

1. **Assume the UI will be bypassed** — 權限檢查在伺服器端，不是靠前端藏按鈕
2. **Tenant isolation as a hard boundary** — 租戶範圍由伺服器強制，不信任前端傳來的 ID
3. **Destructive actions leave a trail** — 軟刪除 + 誰在何時做的 + 簽核制 + 密碼複驗
4. **Defense in depth on authentication** — bcrypt + TOTP 2FA + 失敗次數追蹤 + IP 封鎖
5. **Keep the data inside the perimeter** — VaultAgent 的離線優先設計
6. **Treat model output as untrusted too** — 幻覺防堵層本質是資安問題，不只是品質問題

**這六條全部是從你 repo 裡真實存在的設計抄出來的**（RetainEDU 的 RBAC/租戶隔離/軟刪除稽核/2FA、VaultAgent 的資料邊界與三層 prompt），不是通用資安術語填空。維持一貫原則：沒有真實依據的資安宣稱一律不寫——所以這裡沒有任何證照、滲透測試、合規稽核之類我無法從你的專案文件佐證的東西。如果你實際有這類經歷，那值得另外寫成一則作品，比這個區塊更有份量。

---

## `/resume` 履歷頁

一頁式履歷，**專門為列印/存成 PDF 最佳化**——recruiter 常需要把你的資料轉發給內部團隊，一個網址不方便轉，PDF 才方便。

- 內容**全部從 `content.ts` 現有資料組出來**，不是另外維護一份，所以改了作品描述履歷會同步更新，不會兩邊不一致。
- `globals.css` 底部有一段 `@media print`：整頁從深色主題翻成黑字白底（深色背景列印又難讀又吃墨水），導覽列/頁尾/聊天窗全部隱藏，頁邊距設 14mm。
- 頁面上的「save as PDF」按鈕就是叫瀏覽器的列印對話框，選「另存為 PDF」即可。

**一個刻意處理的細節**：履歷頁會**自動濾掉所有 `TODO` 佔位文字**（`verifiedResult()` 會截掉 `TODO:` 之後的內容，Hero 數字列也會過濾掉還沒填的項目）。因為網站上顯示 TODO 是提醒你去補，但**一份要寄給招募方的 PDF 絕對不能出現佔位符**——RetainEDU 那則的 result 中間夾著 TODO，第一版真的印出來了，已修掉。

---

## 上線前檢查：`npm run check:todos`

```bash
npm run check:todos
```

掃過 `content.ts` 跟 `writing.ts`，列出所有還沒填的 `TODO` 佔位文字並回傳 exit code 1（可以直接串進部署腳本擋下部署）。因為這個網站的原則是「寧可顯示 TODO 也不編數字」，代價就是沒填的佔位符會原封不動出現在正式站上，所以需要一個部署前的守門員。目前跑起來會列出 11 處。

---

## SEO / 分享預覽

這幾個是求職導向網站的基本盤，之前完全沒有：

| 檔案 | 作用 |
|---|---|
| `src/app/opengraph-image.tsx` | 用 `next/og` 在建置時產生 1200×630 分享預覽圖（終端機風格，跟網站同一套視覺）。**貼到 LinkedIn / Slack 時顯示的就是這張**，沒有的話會是一片空白，對求職用途影響很大 |
| `src/app/sitemap.ts` | 自動產生 `sitemap.xml`；草稿文章（`draft: true`）**刻意排除**，寫完才會被搜尋引擎收錄 |
| `src/app/robots.ts` | `robots.txt`（允許全站、附 sitemap 網址） |
| `src/app/icon.svg` | 自訂 favicon，取代 Next.js 預設圖示（原本的 `favicon.ico` 已刪除） |
| `layout.tsx` 的 JSON-LD | `Person` 結構化資料，讓別人 Google 你的名字時搜尋結果比較完整 |

⚠️ **`src/lib/content.ts` 的 `siteUrl` 目前是 `https://ting.example.com`，上線前一定要改成真實網域**——sitemap、robots、OG 標籤都吃這個值，填錯的話分享預覽跟搜尋收錄都會壞掉（`check:todos` 會提醒你）。

---

## Element Synthesis Lab（`/chem`）

元素合成研究平台掛在 `/chem`，是**獨立專案的靜態匯出**，不是這個 repo 的原始碼。

**整合說明另外寫在 [`CHEM-PLATFORM.md`](CHEM-PLATFORM.md)**，平台本身的科學文件則留在它自己的 repo。刻意分成三份、不互相混雜。

要點：

- 原始碼**沒有**合併進來——平台的 `/` 和 `/tools` 會跟本站現有路由衝突，而且它是 Next 15、本站是 Next 16
- 建置產物在 `public/chem/`（279 個檔案，有進版控，部署時才帶得走）
- 平台用 `trailingSlash: true` 匯出（`lab/index.html`），靜態匯出的主站也開了 `trailingSlash`，所以 GitHub Pages 直接就能服務 `/chem/`；舊的 `rewrites()` 已移除（細節見 `CHEM-PLATFORM.md`）
- 平台改版後跑 `npm run sync:chem` 重新建置並同步，不要手動複製
- 這是全站唯一**完全不需要對外連網**的功能頁

---

## Tools 頁面

`/tools` 是一個完全公開、不需要登入的小工具頁，靈感來自 [Personal_app](C:\Personal_app) 裡的開發工具箱，但**刻意只挑了一部分**，原因是：

1. **不是每個工具都還有必要存在**——現在開發大多會用 AI 處理，很多一次性小工具的價值被稀釋了，硬要湊數反而變得不好用。所以這裡只放挑過、真的還常常會用到的：JSON 格式化/驗證、Timestamp 互轉、Base64/URL 編解碼、SHA 雜湊、UUID 產生器、JWT 解碼（不驗簽）、正規表達式測試器（即時標亮）、番茄鐘。
2. **這些工具全部是無狀態的純前端運算**（`crypto.subtle`、`btoa`/`atob`、原生 `RegExp`⋯），資料不會送到任何伺服器，本身也不帶敏感資訊，所以不需要藏在登入後台——直接公開反而更好用，也順便展示一點作品質感。
3. **刻意排除**了 Personal_app 裡另外兩類工具：
   - **網路診斷（DNS/對外IP/TCP測試/Traceroute）**：這種工具本質是「叫你的 server 對外發連線」，掛在公開網站上等於讓任何訪客都能拿你的 server 當跳板去探測別的目標，是一個實質的濫用/SSRF 風險，所以沒有做。
   - **Git 儲存庫總覽**：它掃描的是「執行機器本機的 git 目錄」，這個概念只在你自己的電腦上有意義；部署到公開 server 後，掃「server 的檔案系統」既沒用也是額外的資訊揭露風險，所以也沒有搬。
   - 檔案搜尋、機器監控（SSH/連接埠/程序/Wake-on-LAN）這類本機特權工具，維持先前討論的結論：留在 Personal_app 本身，不接上公開網站。

想再新增或移除工具，直接在 `src/components/tools/ToolsHub.tsx` 的 `TOOLS` 陣列裡加/減一個項目，並在 `src/components/tools/` 下新增對應的工具元件即可，彼此互相獨立，不會互相影響。

---

## ⚠️ 還沒填的地方

**直接跑 `npm run check:todos` 就會列出下面所有項目**（並在還有未填項時 exit 1）。清單：

- `src/lib/content.ts` → `profile.stats`：Hero 數字列的「年資」「帶團隊人數」兩格。
- `src/lib/content.ts` → `work[0].caseStudy.result`（MongoDB）、`work[2].caseStudy.result`（RetainEDU，里程碑已填，正式上線數據還沒）：實際成效，故意沒有編數字。
- `src/lib/writing.ts` → 三篇文章的 `date`（都還是 `TODO: 2026-XX-XX`）；`embed-vs-reference-decision-matrix` 與 `leading-a-mixed-seniority-team` 兩篇的 `body` 也還是大綱，`rag-behind-a-data-perimeter` 已經是完整草稿。
- `src/lib/content.ts` → `siteUrl`：**優先度最高**，目前是 `https://ting.example.com`，會影響 sitemap / robots / 社群分享預覽。
- `src/lib/content.ts` → `profile.location`：目前沒有任何元件顯示它，純粹保留給你未來想加「所在地」時用，不填也不影響現有頁面。

> 這些 TODO 只會出現在網站頁面上，**不會出現在 `/resume` 履歷頁**（會自動濾掉），所以就算還沒填完，履歷 PDF 現在就可以拿去用。

```ts
export const profile = {
  location: "TODO: 城市 / 時區",
  ...
};
```

另外一件不是程式碼裡的 TODO，但也還沒處理：**GitHub 帳號目前可能是空的**（見「已知限制」章節的 Gitea 說明）。

---

## 本機開發

需要 Node.js 20 以上（開發時用的是 Node 22）。

```bash
npm install
npm run dev
```

打開 http://localhost:3000。存檔會自動熱更新。

其他指令：

```bash
npm run lint          # ESLint 檢查
npm run build         # 正式建置（同時會做 TypeScript 型別檢查）
# `npm run start` 不適用：靜態匯出沒有 Node 伺服器，預覽請用 `npx serve out`
npm run check:todos   # 列出所有還沒填的 TODO 佔位文字（上線前必跑）
npm run sync:chem     # 重新建置元素合成平台並同步到 public/chem/
```

---

## 部署：GitHub Pages（靜態匯出）

網站是純靜態匯出（`next.config.ts` 的 `output: "export"`），發佈在 GitHub 的使用者網站
repo **`s9606105/s9606105.github.io`**，網址是 <https://s9606105.github.io>，位於網域根目錄，
所以**不設 `basePath` / `assetPrefix`**。沒有 Node 伺服器、沒有 Docker、沒有環境變數是必填的。

### 本機建置與預覽

```bash
npm run build                 # 產生 out/（SITE_URL 沒設就用 localhost 當網址）
npx serve out                 # 或任何靜態伺服器；預覽 out/ 的樣子
```

要驗證 sitemap / canonical 的網址，建置時帶上正式網址：

```powershell
$env:SITE_URL = "https://s9606105.github.io"; npm run build
```

### 怎麼上線

1. 在 GitHub 建 repo `s9606105.github.io`（Public）。
2. 一次性設定：**Settings → Pages → Build and deployment → Source 選 "GitHub Actions"**。
3. push 到 `main`，`.github/workflows/deploy-pages.yml` 會跑測試、建置、把 `out/` 發佈出去。
   手動重跑：Actions 分頁 → Deploy to GitHub Pages → Run workflow。

`.github/workflows/ci.yml` 照舊在每個分支的每次 push 跑 lint / 測試 / 建置 / audit，不部署。

### 靜態匯出拿掉或改掉了什麼

| 原本 | 現在 |
|---|---|
| Library / Papers / Financials 三個頁面、Ask Ting 聊天窗，以及它們背後的九個 API route 和限流 | **整個移除**：它們靠伺服器代理第三方 API，GitHub Pages 跑不了伺服器程式。程式碼留在 git 歷史（commit `1d1f044` 還完整保留，API 在 `server-api/`） |
| `next.config.ts` 的 `headers()`（安全標頭、`no-store`） | 移除；靜態主機不讓網站自訂標頭，GitHub Pages 用它自己的 |
| `next.config.ts` 的 `rewrites()`（`/chem` → `index.html`） | 移除；`trailingSlash: true` 加上 GitHub Pages 原生支援目錄 `index.html`，`/chem` 會自動導到 `/chem/` |
| `output: "standalone"` | `output: "export"` + `trailingSlash: true` |
| `opengraph-image.tsx`（建置時畫圖） | 改成靜態 `src/app/opengraph-image.png`：匯出的動態版本沒有副檔名，GitHub Pages 會用 `application/octet-stream` 送出，社群預覽可能抓不到。名字或職稱改了要重做這張圖 |
| `robots.ts` / `sitemap.ts` | 加 `export const dynamic = "force-static"`（匯出模式必要）；sitemap 網址補結尾斜線，免得每個網址都被 301 |

### 站上沒有的東西

靜態站沒有後端，所以**沒有**：API、表單送出、登入、資料庫、伺服器端限流、自訂安全標頭。
聯絡頁只列 email / GitHub / LinkedIn，沒有表單。要加功能時，只能用純前端（瀏覽器直連支援
CORS 的第三方服務），或另外架一個後端再從頁面去呼叫。

### 上線前

- `npm audit --omit=dev --audit-level=high`（CI 已經在跑）。
- 靜態版沒有伺服器端的安全標頭與 CSP；`/chem` 大量使用 inline style，本來也沒有 CSP。
- repo 必須是 Public 才能用免費版 GitHub Pages；push 之前確認沒有 `.env`、金鑰被追蹤
  （`.env` 已在 `.gitignore`，目前只有 `.env.example`）。

> Docker 部署（`Dockerfile`、`compose.yaml`、nginx 設定、離線搬 image 的流程）已移除，
> 完整內容在 git 歷史裡（移除前的最後一個 commit 的 README「部署到你自己的 server」）。

---

## 已知限制／可以再加的東西

這次刻意沒做的東西（避免過度設計，你之後想要再加）：

- **沒有留言/評論系統**：文章頁單純顯示內容，沒有做留言功能。
- **沒有多語系切換**：內容目前是中英夾雜（跟你平常溝通的方式一致），沒有做 i18n 路由。
- **沒有分析／追蹤程式碼**：沒有埋 Google Analytics 之類的東西，需要的話自己加。
- **PySpark 還是沒有作品佐證**：跟 Cybersecurity 原本的問題一樣（技術棧有列、作品沒扣回去），但這次能補的只有資安（你的 repo 裡有真實依據），PySpark 我沒有任何可佐證的專案。如果它其實不是你近期主力，考慮直接從技術棧拿掉；如果是，值得補一則作品。
- **GitHub 連結目前是空的個人帳號**：你平常用自架 Gitea，`contact.github` 指向的帳號可能沒什麼公開 repo。建議從 Gitea 挑 2–3 個不涉密的 side project 鏡像/推一份過去，不然 recruiter 點進去看到空的，比沒有連結還扣分。這件事只有你能判斷哪些 repo 適合公開，我沒有幫你做這個決定。

