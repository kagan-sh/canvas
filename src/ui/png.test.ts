import { test } from "node:test";
import assert from "node:assert/strict";

import { base64, canCopyImage, TooLarge } from "./png.ts";

test("bytes become standard base64, in chunks that keep every byte", () => {
  assert.equal(base64(new Uint8Array([65, 66, 67])), "QUJD");
  const bytes = new Uint8Array(0x8000 * 2 + 3).map((_, index) => index % 256);
  assert.equal(Buffer.from(base64(bytes), "base64").equals(Buffer.from(bytes)), true);
});

test("too large is its own error so the panel can say why", () => {
  const cause = new TooLarge("too big");
  assert.equal(cause instanceof Error, true);
  assert.equal(cause.message, "too big");
});

test("the image copy is offered where the clipboard takes a PNG", () => {
  const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)";
  const windows = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0";
  const linux = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/605.1.15 (KHTML, like Gecko)";
  assert.equal(canCopyImage(mac), true);
  assert.equal(canCopyImage(windows), true);
  assert.equal(canCopyImage(linux), false);
  assert.equal(canCopyImage(""), true);
});
