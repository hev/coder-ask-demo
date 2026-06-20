---
id: "user-guides/workspace-access/port-forwarding#dashboard"
title: "Port Forwarding"
heading: "Dashboard"
group: "User Guides"
order: 2813
url: "/docs/user-guides/workspace-access/port-forwarding#dashboard"
anchor: "dashboard"
terms: ["dashboard","explains","port","forwarding","requires","wildcard","access","subject","hostname","length","limit","combined","agent","workspace","user","names","must","exceed","segment","also","describes","defining","resource","template","shows","visual","icon","supports","owner","authenticated","public","share","levels","node","coder","react","slug","https","upload","wikimedia"]
hash: "72ebb23b3a7c3f2cb0f9641489c75261899255152dbbba379af5450cf911c873"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# node app\nresource \"coder_app\" \"node-react-app\" {\n  agent_id  = coder_agent.dev.id\n  slug      = \"node-react-app\"\n  icon      = \"https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg\"\n  url       = \"http://localhost:3000\"\n  subdomain = true\n  share     = \"authenticated\"\n\n  healthcheck {\n    url       = \"http://localhost:3000/healthz\"\n    interval  = 10\n    threshold = 30\n  }\n\n}","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"coder_app","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"subdomain","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"share","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"owner","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"authenticated","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"code","literal":"public","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"section-2","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"datatracker.ietf.org","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"section-2.3.1","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"portforwarddashboard.png","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"},{"kind":"value","literal":"2.3.1","chunkId":"user-guides/workspace-access/port-forwarding#dashboard"}]
sources: [{"chunkId":"user-guides/workspace-access/port-forwarding#dashboard","url":"/docs/user-guides/workspace-access/port-forwarding#dashboard","anchor":"dashboard"}]
---

Explains that dashboard port forwarding requires a wildcard access URL and is subject to a hostname length limit where the combined app, agent, workspace, and user names must not exceed the DNS segment cap. Also describes forwarding by defining an app resource in the template, which shows a visual icon and supports owner, authenticated, or public share levels.
