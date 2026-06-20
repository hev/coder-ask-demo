---
id: "ai-coder/agents/extending-agents#skills"
title: "Extending Agents"
heading: "Skills"
group: "Run AI Coding Agents in Coder"
order: 729
url: "/docs/ai-coder/agents/extending-agents#skills"
anchor: "skills"
terms: ["skills","explains","workspace","reusable","instruction","sets","stored","discovered","automatically","chat","attaches","only","frontmatter","read","discovery","full","content","loaded","demand","dedicated","tools","covers","expected","directory","layout","plus","markdown","file","format","kebab","case","naming","size","constraints","path","safety","rules","reading","supporting","files"]
hash: "deff0eea5b3ed1a054d63c900a3269cf1188ab2f77bb0f87a3c88c9024accc33"
mode: "agent-primary"
facts: [{"kind":"code","literal":".agents/skills/\n├── deep-review/\n│   ├── SKILL.md\n│   └── roles/\n│       ├── security-reviewer.md\n│       └── concurrency-reviewer.md\n├── pull-requests/\n│   └── SKILL.md\n└── refine-plan/\n    └── SKILL.md","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"---\nname: deep-review\ndescription: \"Multi-reviewer code review with domain-specific reviewers\"\n---\n\n# Deep Review\n\nInstructions for the skill go here...","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":".agents/skills/","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"SKILL.md","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"\u003cavailable-skills\u003e","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"read_skill","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"name","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"read_skill_file","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"path","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"description","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"^[a-z0-9]+(-[a-z0-9]+)*$","chunkId":"ai-coder/agents/extending-agents#skills"},{"kind":"code","literal":"..","chunkId":"ai-coder/agents/extending-agents#skills"}]
sources: [{"chunkId":"ai-coder/agents/extending-agents#skills","url":"/docs/ai-coder/agents/extending-agents#skills","anchor":"skills"}]
---

Explains workspace skills as reusable instruction sets stored in the workspace and discovered automatically when a chat attaches, with only frontmatter read at discovery and full content loaded on demand via dedicated tools. Covers the expected directory layout, the frontmatter-plus-markdown file format, kebab-case naming and size constraints, and path-safety rules for reading supporting files.
