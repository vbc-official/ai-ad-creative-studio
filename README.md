# AI Ad Creative Studio

> **EN:** Design multi-angle ad creative briefs, visual prompts, and A/B copy matrices | **VI:** Xây dựng kịch bản hình ảnh quảng cáo đa góc tiếp cận và ma trận thử nghiệm A/B
> **Target Users / Đối tượng:** Performance Marketers, Sellers / Nhà quảng cáo, Chủ shop | **Group:** Global Bilingual | **Categories:** `Marketing, Design, E-commerce`

Design multi-angle ad creative briefs, visual prompts, and A/B copy matrices. Xây dựng kịch bản hình ảnh quảng cáo đa góc tiếp cận và ma trận thử nghiệm A/B.

---

## When to Use / Khi nào sử dụng

- **English:**
- Launching a new paid social campaign and needing a structured 3x3x2 creative testing matrix.
- Writing production briefs for static image ads, carousel ads, or UGC-style short videos.
- Generating detailed visual prompts for designers or AI image tools with proper platform safe zones.
- Refreshing fatigued ad creatives with new psychological angles without changing the core product offer.

## Workflow / Quy trình thực hiện

1. **Build the 3 Angles x 3 Hooks x 2 Formats Matrix (Xây dựng ma trận thử nghiệm 3x3x2):**
2. **Draft Production-Ready Creative Briefs (Viết Brief sản xuất chi tiết):**
3. **Enforce Platform Safe Zones (Kiểm soát vùng an toàn hiển thị):**
4. **Run Compliance Guardrail Check (Kiểm tra tuân thủ chính sách quảng cáo):**
5. **Align Copy & Landing Page Scent (Đồng bộ thông điệp với trang đích):**
6. **Define Creative Iteration Rules (Quy tắc đọc chỉ số & tối ưu vòng sau):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-ad-creative-studio/SKILL.md](./skills/ai-ad-creative-studio/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-ad-creative-studio/references/templates.md](./skills/ai-ad-creative-studio/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-ad-creative-studio.git
```

### Antigravity (Plugin)
Copy `ai-ad-creative-studio/` into your plugins directory / Chép thư mục `ai-ad-creative-studio/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ad-creative-studio\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ad-creative-studio/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-ad-creative-studio/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-ad-creative-studio/SKILL.md` and bilingual templates in `skills/ai-ad-creative-studio/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"English:"*
- *"Launching a new paid social campaign and needing a structured 3x3x2 creative testing matrix"*
- *"Writing production briefs for static image ads, carousel ads, or UGC-style short videos"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
