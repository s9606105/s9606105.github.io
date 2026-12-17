/**
 * 安全內容（secure context）相關的能力偵測
 * -----------------------------------------------------------------------------
 * 瀏覽器把一部分 API 鎖在「安全內容」底下：HTTPS，或 localhost。
 * 用 IP 走純 HTTP（例如 http://192.0.2.10:3000）**不算**安全內容，
 * 這些 API 會直接是 undefined——不是丟例外，是根本不存在，
 * 所以 try/catch 抓不到，只會得到 "Cannot read properties of undefined"。
 *
 * 實測（http://192.0.2.10:3000）：
 *   isSecureContext      false
 *   crypto.subtle        undefined   ← 雜湊工具
 *   crypto.randomUUID    undefined   ← UUID 工具
 *   navigator.clipboard  undefined   ← 所有複製按鈕
 *   crypto.getRandomValues  function ← 沒有被限制，可用來自己組 UUID
 *   document.execCommand    function ← 舊的複製方式，可當退路
 *
 * 因此這裡的原則是：能自己補的就補（UUID、複製），補不了的就明講原因（雜湊），
 * 不要讓工具看起來只是「壞掉了」。
 */

/** 這個瀏覽器分頁是否處於安全內容 */
export function isSecureContext(): boolean {
  return typeof window !== "undefined" && window.isSecureContext === true;
}

/** Web Crypto 的 SubtleCrypto 是否可用（雜湊需要，且沒有合理的替代方案） */
export function hasSubtleCrypto(): boolean {
  return typeof crypto !== "undefined" && typeof crypto.subtle !== "undefined";
}

/**
 * 產生 RFC 4122 version 4 UUID。
 * 優先用 crypto.randomUUID；它不存在時（非安全內容）改用 getRandomValues 自己組——
 * 亂數來源是同一個 CSPRNG，所以品質沒有差別，只是要自己填版本與變體位元。
 */
export function uuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40; // version 4
  b[8] = (b[8] & 0x3f) | 0x80; // variant 10xx
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * 複製文字到剪貼簿，回傳是否成功。
 * navigator.clipboard 只在安全內容下存在；沒有的話退回 execCommand("copy")。
 * execCommand 已被標記為 deprecated，但目前所有瀏覽器都還支援，
 * 而且它是純 HTTP 下唯一能用的方式。
 */
export async function copyText(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // 使用者拒絕權限或分頁沒有焦點——繼續往下走退路
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    // 放在畫面外，避免捲動跳動
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
