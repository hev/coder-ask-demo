---
id: "admin/networking#requirements"
title: "Networking"
heading: "Requirements"
group: "Administration"
order: 283
url: "/docs/admin/networking#requirements"
anchor: "requirements"
terms: ["requirements","lists","networking","good","broadband","connection","minimum","latency","packet","loss","thresholds","server","workspace","ability","clients","agents","reach","http","https","websocket","support","proxy","direct","connections","client","must","both","sides","able","discover","reachable","address","stun","exchange","traffic","required","ports","coder","access","port"]
hash: "85dae4e337f07a5a3bbfcb5e10ae69c2be02f27f008cdc279c26c2463dfd023f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"admin/networking#requirements"},{"kind":"code","literal":"coder ssh","chunkId":"admin/networking#requirements"},{"kind":"code","literal":"coder port-forward","chunkId":"admin/networking#requirements"},{"kind":"code","literal":"ssh coder.\u003cworkspace\u003e","chunkId":"admin/networking#requirements"},{"kind":"code","literal":"ip:port","chunkId":"admin/networking#requirements"},{"kind":"code","literal":"udp/3478","chunkId":"admin/networking#requirements"},{"kind":"flag","literal":"--derp-server-stun-addresses","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"0.5","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"e.g","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"marketplace.visualstudio.com","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"coder.coder-remote","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"plugins.jetbrains.com","chunkId":"admin/networking#requirements"},{"kind":"value","literal":"www.wireguard.com","chunkId":"admin/networking#requirements"}]
sources: [{"chunkId":"admin/networking#requirements","url":"/docs/admin/networking#requirements","anchor":"requirements"}]
---

Lists networking requirements: a good broadband connection with minimum latency and packet-loss thresholds to the server and workspace, the ability for all clients and agents to reach the server over HTTP/HTTPS with websocket support in any proxy. For direct connections, the client must use the CLI and both sides must be able to discover a reachable address (via STUN) and exchange UDP traffic on the required ports.
