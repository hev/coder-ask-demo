---
id: "about/contributing/templates#template-best-practices"
title: "Templates"
heading: "Template best practices"
group: "About"
order: 78
url: "/docs/about/contributing/templates#template-best-practices"
anchor: "template-best-practices"
terms: ["template","best","practices","lays","covering","design","principles","complete","platform","specific","production","ready","user","friendly","infrastructure","setup","integrating","registry","modules","common","features","such","ides","cloning","file","browsing","dotfiles","plus","guidance","exposing","meaningful","variables","variable","repo","description","repository","clone","type","string","default"]
hash: "09e331c36955f09b4b301a7c9916fbc0ee2bd514f9ac6dce78c2e9f48b738b2e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"variable \"git_repo_url\" {\n  description = \"Git repository to clone\"\n  type        = string\n  default     = \"\"\n}\n\nvariable \"instance_type\" {\n  description = \"Instance type for the workspace\"\n  type        = string\n  default     = \"t3.medium\"\n}\n\nvariable \"workspace_name\" {\n  description = \"Name for the workspace\"\n  type        = string\n  default     = \"dev-workspace\"\n}","chunkId":"about/contributing/templates#template-best-practices"}]
sources: [{"chunkId":"about/contributing/templates#template-best-practices","url":"/docs/about/contributing/templates#template-best-practices","anchor":"template-best-practices"}]
---

Lays out template best practices, covering design principles (complete, platform-specific, production-ready, user-friendly), infrastructure setup, and integrating registry modules for common features such as IDEs, Git cloning, file browsing, and dotfiles, plus guidance on exposing meaningful variables.
