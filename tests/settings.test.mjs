import assert from "node:assert/strict";
import { test } from "node:test";
import { settings } from "../settings.mjs";

test("the key the page gets is the publishable one", () => {
  assert.match(settings.publicKey, /^sb_publishable_/);
});
