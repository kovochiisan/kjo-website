import { test } from "node:test";
import assert from "node:assert/strict";
import { optimizedUrl, responsiveSrcSet, shouldUseVercelDelivery } from "../src/lib/images.js";

test("only allowed local assets and widths are transformed", () => {
  assert.equal(optimizedUrl("/assets/1-abc.jpg", 640), "/_vercel/image?url=%2Fassets%2F1-abc.jpg&w=640&q=75");
  assert.equal(optimizedUrl("https://other.example/image.jpg", 640), "https://other.example/image.jpg");
  assert.equal(optimizedUrl("/assets/logo.svg", 640), "/assets/logo.svg");
  assert.equal(optimizedUrl("/assets/1.jpg", 100), "/assets/1.jpg");
});
test("srcset uses the configured size candidates", () => {
  const set = responsiveSrcSet("/assets/1.jpg", [320,640,123]);
  assert.match(set, /w=320&q=75 320w/);
  assert.match(set, /w=640&q=75 640w/);
  assert.doesNotMatch(set, /123/);
});
test("delivery is restricted to Vercel by default and can be disabled", () => {
  assert.equal(shouldUseVercelDelivery("kjo-website.vercel.app"), true);
  assert.equal(shouldUseVercelDelivery("localhost"), false);
  assert.equal(shouldUseVercelDelivery("vercel.app.example.org"), false);
  assert.equal(shouldUseVercelDelivery("kjo-website.vercel.app", "false"), false);
  assert.equal(shouldUseVercelDelivery("custom.example", "true"), true);
});
