import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText, hasSubtleCrypto, isSecureContext, uuidV4 } from "./browser-capability";

const V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

// jsdom doesn't implement document.execCommand at all (not even as a no-op),
// unlike every real browser. vi.spyOn requires the property to already exist,
// so stub it once here — the real function's actual behavior is irrelevant
// to these tests, which only check that copyText *calls* it as the fallback.
if (typeof document.execCommand !== "function") {
  // @ts-expect-error jsdom doesn't type or implement this DOM method
  document.execCommand = () => false;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("isSecureContext / hasSubtleCrypto", () => {
  it("reflects window.isSecureContext", () => {
    // jsdom's default test origin is a plain http:// URL, so this is false —
    // exactly the "served over plain HTTP" case this module exists to handle.
    expect(isSecureContext()).toBe(false);
  });

  it("hasSubtleCrypto reports whether crypto.subtle exists", () => {
    expect(hasSubtleCrypto()).toBe(typeof crypto.subtle !== "undefined");
  });
});

describe("uuidV4", () => {
  it("produces a well-formed RFC 4122 v4 UUID via the native path", () => {
    if (typeof crypto.randomUUID !== "function") return; // environment lacks it; fallback test below covers the logic
    const id = uuidV4();
    expect(id).toMatch(V4_RE);
  });

  it("falls back to getRandomValues when crypto.randomUUID is unavailable, producing the same v4 shape", () => {
    // This is the actual code path exercised on a plain-HTTP, non-secure-context
    // origin — verified live in-session against a LAN IP where randomUUID is
    // undefined. Simulated here by deleting it.
    const original = crypto.randomUUID;
    // @ts-expect-error deliberately removing the method to force the fallback
    delete crypto.randomUUID;
    try {
      const ids = Array.from({ length: 200 }, () => uuidV4());
      for (const id of ids) expect(id).toMatch(V4_RE);
      // getRandomValues is a real CSPRNG in jsdom/Node, so collisions across
      // 200 draws would indicate a bug in the byte-to-hex assembly, not chance.
      expect(new Set(ids).size).toBe(200);
    } finally {
      crypto.randomUUID = original;
    }
  });
});

describe("copyText", () => {
  it("uses navigator.clipboard.writeText when available and returns true on success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const ok = await copyText("hello");
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
  });

  it("falls back to execCommand when clipboard.writeText rejects", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    const execSpy = vi.spyOn(document, "execCommand").mockReturnValue(true);
    const ok = await copyText("hello");
    expect(ok).toBe(true);
    expect(execSpy).toHaveBeenCalledWith("copy");
  });

  it("falls back to execCommand when navigator.clipboard doesn't exist at all (plain HTTP)", async () => {
    Object.assign(navigator, { clipboard: undefined });
    const execSpy = vi.spyOn(document, "execCommand").mockReturnValue(true);
    const ok = await copyText("hello");
    expect(ok).toBe(true);
    expect(execSpy).toHaveBeenCalledWith("copy");
  });

  it("returns false when both paths fail", async () => {
    Object.assign(navigator, { clipboard: undefined });
    vi.spyOn(document, "execCommand").mockImplementation(() => {
      throw new Error("blocked");
    });
    const ok = await copyText("hello");
    expect(ok).toBe(false);
  });
});
