#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-ad-creative-studio",
  "title": "AI Ad Creative Studio - Design multi-angle ad creative briefs, visual prompts, and A/B copy matrices | Xây dựng kịch bản hình ảnh quảng cáo đa góc tiếp cận và ma trận thử nghiệm A/B",
  "description": "Design multi-angle ad creative briefs, visual prompts, and A/B copy matrices. Xây dựng kịch bản hình ảnh quảng cáo đa góc tiếp cận và ma trận thử nghiệm A/B. Target: Performance Marketers, Sellers / Nhà quảng cáo, Chủ shop.",
  "prompts": [
    "English:",
    "Launching a new paid social campaign and needing a structured 3x3x2 creative testing matrix",
    "Writing production briefs for static image ads, carousel ads, or UGC-style short videos"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
