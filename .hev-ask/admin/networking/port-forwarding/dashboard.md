---
id: "admin/networking/port-forwarding#dashboard"
title: "Port Forwarding"
heading: "Dashboard"
group: "Administration"
order: 293
url: "/docs/admin/networking/port-forwarding#dashboard"
anchor: "dashboard"
terms: ["dashboard","explains","port","forwarding","requires","wildcard","access","subject","limit","hostname","segment","length","describes","workspace","resource","showing","visual","icon","valid","share","levels","owner","authenticated","public","node","coder","react","agent","slug","https","upload","wikimedia","wikipedia","commons","http","localhost","3000","subdomain","true","healthcheck"]
hash: "dbdba3cbff4afeed38bd6d7243cb3c0dc6b8e7474bf1628567883b704e847177"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# node app\nresource \"coder_app\" \"node-react-app\" {\n  agent_id  = coder_agent.dev.id\n  slug      = \"node-react-app\"\n  icon      = \"https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg\"\n  url       = \"http://localhost:3000\"\n  subdomain = true\n  share     = \"authenticated\"\n\n  healthcheck {\n    url       = \"http://localhost:3000/healthz\"\n    interval  = 10\n    threshold = 30\n  }\n\n}","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"coder_app","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"subdomain","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"share","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"owner","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"authenticated","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"code","literal":"public","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"section-2","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"datatracker.ietf.org","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"section-2.3.1","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"portforwarddashboard.png","chunkId":"admin/networking/port-forwarding#dashboard"},{"kind":"value","literal":"2.3.1","chunkId":"admin/networking/port-forwarding#dashboard"}]
sources: [{"chunkId":"admin/networking/port-forwarding#dashboard","url":"/docs/admin/networking/port-forwarding#dashboard","anchor":"dashboard"}]
---

Explains dashboard port forwarding, which requires a wildcard access URL and is subject to a DNS limit on hostname segment length. Describes forwarding from a workspace app resource (showing a visual icon) and the valid share levels of owner, authenticated, and public.
