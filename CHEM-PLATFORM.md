# Element Synthesis Lab — 整合說明

> 這份文件**只講「這個平台怎麼掛在 TingWeb 上」**，不重複平台本身的科學內容與功能說明。
> 平台自己的完整文件（資料來源、科學方法、誤差分析、模組說明）留在它自己的 repo：
> `C:\Project\game\README.md`。兩份刻意分開，改平台功能時不用動這裡，改整合方式時不用動那裡。

---

## 一句話

元素合成研究平台是**獨立的 Next.js 專案**，以靜態匯出的形式掛在 `tingweb` 的 `/chem` 路徑下。
原始碼沒有合併進來，只有建置產物。

---

## 為什麼不把原始碼合併進來

評估過三種做法，選了第三種：

| 做法 | 結論 |
| --- | --- |
| **合併原始碼進 TingWeb** | ❌ **路由直接衝突**：平台用 `/` 當週期表、用 `/tools` 當計算工具，而 TingWeb 這兩條路徑都已經被佔用（首頁、開發者工具）。要合併就得改掉平台內部所有連結。另外平台是 **Next 15.5**、TingWeb 是 **Next 16.2**，跨大版本遷移的風險與這件事的收益不成比例。 |
| **另起一個 process 反向代理** | 可行，但要多顧一個常駐服務。平台是純靜態的，為它養一個 Node process 不划算。 |
| **靜態匯出掛在子路徑** ✅ | 平台自己的 README 就把這條列為「推薦」做法，它的 `next.config.mjs` 本來就支援 `NEXT_PUBLIC_BASE_PATH`。單一部署、單一 process、離線可用。 |

---

## 檔案在哪

```
public/chem/          ← 建置產物，299 個檔案（不是原始碼）
  index.html            週期表首頁
  lab/index.html        合成實驗室
  element/H/index.html  118 個元素頁
  nuclear/  products/  reactions/  tools/  verify/
  _next/static/...      平台自己的 JS / CSS
```

原始碼在別的地方（預設 `../game`），**不在這個 repo 裡**。

---

## 一個必要的技術修正：目錄索引解析

這是整合時唯一真正卡住的地方，記錄下來免得日後有人「清理」掉那段設定。

**問題**：平台匯出時用 `trailingSlash: true`，所以產生的是 `lab/index.html` 這種結構，
內部連結指向 `/chem/lab/`。但 TingWeb 的 Next 沒開 trailing slash，而且
**Next 服務 `public/` 只做精確路徑對應，不會把目錄解析成底下的 `index.html`**。

實測結果（加 rewrite 之前）：

```
/chem                 → 404      ← 檔案明明就在，但 Next 不會自己找 index.html
/chem/lab             → 404
/chem/index.html      → 200      ← 只有寫完整檔名才拿得到
/chem/_next/....css   → 200      ← 資源檔本來就正常
```

> **現況（靜態匯出 / GitHub Pages）**：下面的 `rewrites()` 已經移除，因為靜態匯出不支援 rewrites。
> 改由 `trailingSlash: true` + GitHub Pages 原生的目錄 `index.html` 服務 `/chem/`，不再需要它。
> 保留以下內容是為了記錄當時為什麼需要它（改回自架 Node server 時會再用到）。

**解法**：`next.config.ts` 裡的 `fallback` rewrites。

```ts
async rewrites() {
  return {
    beforeFiles: [],
    afterFiles: [],
    fallback: [
      { source: "/chem", destination: "/chem/index.html" },
      { source: "/chem/:path*", destination: "/chem/:path*/index.html" },
    ],
  };
}
```

**為什麼一定要用 `fallback` 這個階段**：Next 的 rewrite 分三段執行，`fallback` 是
**所有靜態資源都檢查完、要吐 404 之前**才跑。所以平台自己的 JS/CSS 會先以實體檔案
被服務掉，只有「本來就會 404」的路徑才會被補上 `/index.html`。

如果改用 `beforeFiles`，`/chem/_next/static/foo.js` 會被改寫成
`/chem/_next/static/foo.js/index.html`，**整包 JS 會直接掛掉**。這是個很容易踩的坑。

修正後實測全部 200：

```
/chem  /chem/lab  /chem/nuclear  /chem/products
/chem/reactions  /chem/tools  /chem/element/Fe
```

深層連結帶參數也正常：`/chem/lab?add=Al&add=Fe2O3&ignite=1&T=1500`
（鋁熱反應，含 canvas 動畫與熱力學面板）實測可正確載入。

---

## 回主站的路（修正「只進不出」）

第一版整合完只有「進」沒有「出」——進到 `/chem` 之後沒有任何連結能回到主站。已修，
平台導覽列左側現在有一條「← Ting」。

實作上有兩個必須注意的點，寫在 `game/src/components/NavBar.tsx` 的註解裡：

1. **只在被嵌入時顯示。** 判斷依據是 `NEXT_PUBLIC_BASE_PATH` 有沒有值。
   平台獨立部署時根本沒有「上層網站」，這時候放一個回不去哪裡的連結只會更混亂。
2. **必須用原生 `<a>`，不能用 `next/link`。** `<Link href="/">` 會被 Next 自動補上
   basePath 變成 `/chem/`——那是週期表自己，按了等於沒反應。原生 `<a href="/">`
   不會被改寫，才能真的跳出 basePath。

顯示的名稱由 `NEXT_PUBLIC_PARENT_LABEL` 決定，`npm run sync:chem` 會自動帶入 `Ting`。

---

## 導覽列的處理

`/chem` **不是 Next 的路由**，所以不能用 `<Link>` 連過去——client router 會去找一個
它沒有的頁面。`content.ts` 的 nav item 因此多了一個 `standalone` 旗標：

```ts
{ href: "/chem/", label: "chem lab", standalone: true }
```

`Nav.tsx` 看到這個旗標就改渲染 `<a>`，讓瀏覽器做真正的頁面跳轉。
未來若還有別的獨立子站掛進來，沿用同一個旗標即可。

---

## 更新平台內容

平台改版後，`public/chem/` 裡的東西就過期了。**不要手動複製**，跑：

```bash
npm run sync:chem
```

它會到 `../game` 重新建置（自動帶上 `--base=chem`）再同步過來。
原始碼放在別的位置的話：

```bash
npm run sync:chem -- --source /path/to/game
```

> **Windows 注意**：一定要用 `--base=chem` 這種**不帶開頭斜線**的寫法。
> Git Bash / MSYS 會把 `/chem` 自動轉成 Windows 路徑，平台的建置腳本偵測到會直接報錯。
> `sync:chem` 已經處理好了，手動下指令時才要注意。

---

## 部署注意

- `public/chem/` 是**建置產物，但有進版控**。這是刻意的：站台是從這個 repo 建置
  並發佈到 GitHub Pages 的，如果把它 gitignore 掉，部署出去的站就會少掉整個 `/chem`。
  代價是 repo 多了 299 個檔案、平台更新時 diff 會很大。
- 平台**完全不需要對外連網**，也沒有任何環境變數或 API 金鑰。
  它是純靜態檔案，所以直接放在 GitHub Pages 上就能跑。
- 這個平台的 127 個頁面**不在 `sitemap.xml` 裡**，只列了入口 `/chem`。
  TingWeb 的 sitemap 產生器看不到那個獨立建置的內容。真要做 SEO 的話，
  可以讓平台自己輸出一份 sitemap 再合併。

---

## 設計語言統一

平台原本有自己的一套配色，點過去會明顯換一套視覺。現在**兩邊共用同一組設計代幣**，
改動都在 `game/src/app/globals.css` 與 `NavBar.tsx`：

| 項目 | 統一後 |
| --- | --- |
| 底色 | `#05070a`（與主站 `--background` 相同） |
| 主色 | `#2dd4bf` 青綠（原本是 `#4cc9f0` 天藍） |
| 輔色 | `#a78bfa` 紫（與主站 `--accent-2` 相同） |
| 文字／線框 | 對齊主站的 `--foreground` / `--muted` / `--border` |
| 背景紋理 | 加上主站的**藍圖網格**（48px），保留原本兩道極淡光暈 |
| 字體 | Inter ／ JetBrains Mono ／ Space Grotesk，與主站同一組 |
| 導覽列 | 等寬字、無底色、目前頁用 `[ 週期表 ]` 方括號標示——與主站相同慣例 |

**順手修掉一個既有問題**：平台原本只在 CSS 的 `font-family` 裡寫了 `"Inter"` 與
`"JetBrains Mono"` 的**名稱，卻從來沒有真的載入字體**，所以一直是用系統後備字型算繪。
改用 `next/font` 之後才真的載到——這也是同步後檔案數從 279 增加到 295 的原因（多出字體檔）。

### 刻意沒有統一的部分

**元素分類色與放熱／吸熱配色維持原樣。** 那些是承載科學意義的資料而不是裝飾：
鹼金屬的紅、惰性氣體的紫、過渡金屬的藍必須維持可辨識，否則週期表會失去它要傳達的資訊。
已實測確認換色後這些分類色仍然分群正確。這條界線寫在 `globals.css` 的註解裡。

---

## 已知的整合層限制

以下都是「整合方式」造成的，不是平台本身的問題：

- **兩邊仍是各自獨立的 build。** 視覺已統一，但原始碼沒有合併（原因見上方的取捨表）。
  代價是設計代幣有兩份：改主站的顏色時，`game/src/app/globals.css` 要手動跟上。
  若日後希望連這點都自動化，可以把代幣抽成一個共用的 CSS 檔由兩邊 import。
- **平台的 `/tools` 是它自己的計算工具**（配平器、電化學），跟 TingWeb 的 `/tools`
  （JSON/Base64/JWT 等開發者工具）是**兩個不同的頁面**，網址分別是 `/chem/tools`
  和 `/tools`。名字撞了但功能無關，說明文件裡要講清楚免得混淆。
