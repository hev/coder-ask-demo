---
id: "admin/templates/startup-coordination#quick-start"
title: "Startup Dependencies"
heading: "Quick Start"
group: "Administration"
order: 558
url: "/docs/admin/templates/startup-coordination#quick-start"
anchor: "quick-start"
terms: ["quick","start","provides","showing","sync","commands","added","startup","scripts","declaring","wants","marking","completing","exit","trap","points","usage","troubleshooting","example","docs","coder","complete","script","want","other","existing","logic","workspace","coordination","calls","required","more","information","refer","documentation","view","examples"]
hash: "201be35a27c4b68f9ad562d5884031d8ea0103241d4cd39c7c3e4331454902be"
mode: "agent-primary"
facts: [{"kind":"code","literal":"trap 'coder exp sync complete my-script' EXIT\n  coder exp sync want my-script my-other-script\n  coder exp sync start my-script\n  # Existing startup logic","chunkId":"admin/templates/startup-coordination#quick-start"},{"kind":"code","literal":"coder exp sync (start|complete)","chunkId":"admin/templates/startup-coordination#quick-start"}]
sources: [{"chunkId":"admin/templates/startup-coordination#quick-start","url":"/docs/admin/templates/startup-coordination#quick-start","anchor":"quick-start"}]
---

Provides a quick-start showing the sync commands added to startup scripts (declaring wants, marking start, and completing on exit via a trap), and points to the usage, troubleshooting, and example docs.
