---
id: "admin/networking#geo-distribution"
title: "Networking"
heading: "Geo-distribution"
group: "Administration"
order: 281
url: "/docs/admin/networking#geo-distribution"
anchor: "geo-distribution"
terms: ["distribution","covers","connections","direct","need","special","config","sped","physical","proximity","relying","stun","traversal","relayed","coder","built","derp","relay","tailscale","global","fleet","custom","servers","while","dashboard","only","distributed","high","availability","mode","premium","edition","server","https","controlplane","derpmap","default","json","regions","regionid"]
hash: "f72555ae457c7536bf0753abcb8f3627f11da81c4227539e550324bfa6df748c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --derp-config-url https://controlplane.tailscale.com/derpmap/default","chunkId":"admin/networking#geo-distribution"},{"kind":"code","literal":"# derpmap.json\n{\n  \"Regions\": {\n    \"1\": {\n      \"RegionID\": 1,\n      \"RegionCode\": \"myderp\",\n      \"RegionName\": \"My DERP\",\n      \"Nodes\": [\n        {\n          \"Name\": \"1\",\n          \"RegionID\": 1,\n          \"HostName\": \"your-hostname.com\"\n        }\n      ]\n    }\n  }\n}","chunkId":"admin/networking#geo-distribution"},{"kind":"code","literal":"coder server --derp-config-path derpmap.json","chunkId":"admin/networking#geo-distribution"},{"kind":"code","literal":"coder server","chunkId":"admin/networking#geo-distribution"},{"kind":"flag","literal":"--derp-server-stun-addresses","chunkId":"admin/networking#geo-distribution"},{"kind":"value","literal":"e.g","chunkId":"admin/networking#geo-distribution"},{"kind":"value","literal":"tailscale.com","chunkId":"admin/networking#geo-distribution"},{"kind":"value","literal":"coder.com","chunkId":"admin/networking#geo-distribution"}]
sources: [{"chunkId":"admin/networking#geo-distribution","url":"/docs/admin/networking#geo-distribution","anchor":"geo-distribution"}]
---

Covers geo-distribution of connections: direct connections need no special config and are sped up by physical proximity, relying on STUN for NAT traversal. Relayed connections use Coder's built-in DERP relay, Tailscale's global DERP fleet, or custom DERP servers, while dashboard connections can only be geo-distributed using High Availability mode in the Premium edition.
