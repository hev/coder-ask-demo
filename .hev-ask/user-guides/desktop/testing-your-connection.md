---
id: "user-guides/desktop#testing-your-connection"
title: "Coder Desktop"
heading: "Testing Your Connection"
group: "User Guides"
order: 2718
url: "/docs/user-guides/desktop#testing-your-connection"
anchor: "testing-your-connection"
terms: ["testing","connection","shows","verify","coder","desktop","once","active","ping","test","opening","workspace","service","browser","includes","platform","specific","commands","macos","windows","ping6","http","port","connected","access","workspaces","services","open","replacing","want","3000","frontend","8080"]
hash: "02fce002fda5cfc4511e1b832015c43573a6ec9e3d0d73e21ad58b7188cfdcc2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"ssh your-workspace.coder","chunkId":"user-guides/desktop#testing-your-connection"},{"kind":"code","literal":"# macOS\nping6 -c 3 your-workspace.coder\n\n# Windows\nping -n 3 your-workspace.coder","chunkId":"user-guides/desktop#testing-your-connection"},{"kind":"code","literal":"http://your-workspace.coder:PORT","chunkId":"user-guides/desktop#testing-your-connection"},{"kind":"code","literal":"PORT","chunkId":"user-guides/desktop#testing-your-connection"},{"kind":"value","literal":"e.g","chunkId":"user-guides/desktop#testing-your-connection"}]
sources: [{"chunkId":"user-guides/desktop#testing-your-connection","url":"/docs/user-guides/desktop#testing-your-connection","anchor":"testing-your-connection"}]
---

Shows how to verify a Coder Desktop connection once it is active, using SSH, a ping test, or opening a workspace web service in the browser. Includes platform-specific ping commands for macOS and Windows.
