---
id: "ai-coder/agent-firewall/version#compatibility-with-older-versions"
title: "Version Compatibility"
heading: "Compatibility with Older Versions"
group: "Run AI Coding Agents in Coder"
order: 697
url: "/docs/ai-coder/agent-firewall/version#compatibility-with-older-versions"
anchor: "compatibility-with-older-versions"
terms: ["compatibility","older","versions","covers","configuration","needed","coder","before","newer","claude","code","module","embedded","boundary","subcommand","unavailable","firewall","directly","version","expects","requires","pinning","source","registry","enable","true","available","installation","case","need","useboundarydirectly","terraform","explicitly","boundaryversion","specify","agent","install","example","enableboundary"]
hash: "03aa348fd4052b80156a1225fe81501a8472bd951556be962086e201f6f634fb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"claude-code\" {\n  source              = \"dev.registry.coder.com/coder/claude-code/coder\"\n  version             = \"4.7.0\"\n  enable_boundary     = true\n  use_boundary_directly = true\n  boundary_version    = \"0.6.0\"\n}","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"code","literal":"module \"claude-code\" {\n  source              = \"dev.registry.coder.com/coder/claude-code/coder\"\n  version             = \"4.6.0\"\n  enable_boundary     = true\n  boundary_version    = \"0.6.0\"\n}","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"code","literal":"coder boundary","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"code","literal":"use_boundary_directly = true","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"code","literal":"boundary_version","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"value","literal":"v2.30.0","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"},{"kind":"value","literal":"v4.7.0","chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions"}]
sources: [{"chunkId":"ai-coder/agent-firewall/version#compatibility-with-older-versions","url":"/docs/ai-coder/agent-firewall/version#compatibility-with-older-versions","anchor":"compatibility-with-older-versions"}]
---

Covers configuration needed on older versions: using Coder before v2.30.0 with a newer Claude Code module (the embedded boundary subcommand is unavailable, so you set the firewall to run directly and pin its version), and using an older Claude Code module that expects the firewall to run directly and requires pinning the version.
