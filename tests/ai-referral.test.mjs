import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveReferral } from "../src/lib/aiReferral.ts";

const page = new URL("https://www.kelp.agency/contact/");
const stored = "chatgpt|1000";

test("recognizes provider domains and keeps only a provider label", () => {
  for (const [domain, label] of [
    ["chat.openai.com", "chatgpt"],
    ["chatgpt.com", "chatgpt"],
    ["www.perplexity.ai", "perplexity"],
    ["gemini.google.com", "gemini"],
    ["claude.ai", "claude"],
    ["copilot.microsoft.com", "copilot"],
    ["grok.com", "grok"],
  ]) {
    assert.deepEqual(resolveReferral(page, "https://" + domain + "/private", null, 1000), { label, arrival: true });
  }
});

test("tagged sources take precedence, including non-AI campaigns", () => {
  const tagged = new URL("?utm_source=ChatGPT.com", page);
  assert.deepEqual(resolveReferral(tagged, "https://claude.ai/", null, 1000), {
    label: "chatgpt", arrival: true,
  });
  tagged.searchParams.set("utm_source", "newsletter");
  assert.equal(resolveReferral(tagged, "https://claude.ai/", stored, 1500), null);
});

test("internal navigation carries the source without counting a new referral", () => {
  assert.deepEqual(resolveReferral(page, page.origin, stored, 2000), {
    label: "chatgpt", arrival: false,
  });
  assert.equal(resolveReferral(page, "", stored, 1000 + 30 * 60000), null);
  assert.equal(resolveReferral(page, "", "unknown|1000", 2000), null);
});

test("unrelated referrals and campaign changes clear prior attribution", () => {
  for (const domain of ["fakechatgpt.com", "chatgpt.com.example.org", "google.com", "bing.com"]) {
    assert.equal(resolveReferral(page, "https://" + domain, stored, 2000), null);
  }
  assert.equal(resolveReferral(new URL("?gclid=abc", page), "", stored, 2000), null);
});
