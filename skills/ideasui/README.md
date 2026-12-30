# IdeasUI Agent Skill

Consumer-facing skill for AI coding assistants (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI) to build accessible React UIs with IdeasUI.

## Install

### Using the `skills` CLI

```bash
npx skills add ideas2logic-lab/ideasui
```

### Manual Copy

Copy the `skills/ideasui` folder into your project's skill directory:

- **Antigravity:** `.agents/skills/ideasui/`
- **Claude Code:** `.claude/skills/ideasui/`
- **Global Antigravity:** `~/.gemini/config/skills/ideasui/`

## Contents

- `SKILL.md` — Setup, dark mode, core coding rules, live docs URLs, and example usage.
- `references/components.md` — Full list of 45 documented components and standalone packages.
- `references/theming.md` — Semantic OKLCH tokens, custom brand overrides, `useTheme()` API, and standalone CSS.
