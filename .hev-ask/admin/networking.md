---
id: "admin/networking"
title: "Networking"
heading: null
group: "Administration"
order: 277
url: "/docs/admin/networking"
anchor: null
terms: ["introduces","coder","networking","layer","whose","topology","workspaces","servers","users","server","needs","inbound","address","reachable","prefers","direct","encrypted","connections","relays","through","traversal","fails","backed","tailscale","open","source","stack","understand","network","three","types","nodes","must","otherwise","topologies","just","work","possible","establish","between"]
hash: "2efdc95d8439f447eb67d66a8af8f57ef852440d6fe7e4d1e3c116bda5064170"
mode: "agent-primary"
facts: [{"kind":"value","literal":"tailscale.com","chunkId":"admin/networking"}]
sources: [{"chunkId":"admin/networking","url":"/docs/admin/networking","anchor":null}]
---

Introduces Coder's networking layer, whose topology has workspaces, Coder servers, and users. The server needs an inbound address reachable by users and workspaces; Coder prefers direct, end-to-end-encrypted connections and relays through the server when NAT traversal fails, with networking backed by Tailscale's open-source stack.
