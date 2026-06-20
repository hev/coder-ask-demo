---
id: "admin/integrations/platformx#coder-platformx-events-middleware"
title: "DX PlatformX"
heading: "coder-platformx-events-middleware"
group: "Administration"
order: 219
url: "/docs/admin/integrations/platformx#coder-platformx-events-middleware"
anchor: "coder-platformx-events-middleware"
terms: ["coder","platformx","events","middleware","describes","receives","notification","webhooks","reformats","compatible","covering","supported","types","workspace","created","manually","updated","user","account","suspended","activated","required","environment","variables","logging","levels","health","check","webhook","receiver","endpoints","sample","level","debug","info","warning","getdx","tracked","post","help"]
hash: "236a242f85b9d7d5cd56dcbcdffca6ab5d492cd3cfa254d4dfca72b21834cc8f"
mode: "agent-primary"
facts: [{"kind":"code","literal":".env","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":".env.sample","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"LOG_LEVEL","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"DEBUG","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"INFO","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"WARNING","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"GETDX_API_KEY","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"your-api-key","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"EVENTS_TRACKED","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"\"Workspace Created,User Account Suspended\"","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"GET /","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"code","literal":"POST /","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"value","literal":"help.getdx.com","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/platformx#coder-platformx-events-middleware"}]
sources: [{"chunkId":"admin/integrations/platformx#coder-platformx-events-middleware","url":"/docs/admin/integrations/platformx#coder-platformx-events-middleware","anchor":"coder-platformx-events-middleware"}]
---

Describes the middleware that receives Coder notification webhooks and reformats them into PlatformX-compatible events, covering the supported notification types (workspace created, workspace manually updated, and user account created, suspended, and activated), required environment variables, logging levels, and its health-check and webhook-receiver endpoints.
