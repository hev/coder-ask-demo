---
id: "admin/monitoring/health-check#derp"
title: "Health Check"
heading: "DERP"
group: "Administration"
order: 244
url: "/docs/admin/monitoring/health-check#derp"
anchor: "derp"
terms: ["derp","describes","health","checks","relay","servers","communicate","workspace","agents","lists","warnings","errors","node","falling","back","websocket","possible","misconfigured","proxy","unhealthy","nodes","available","stun","returning","different","addresses","sign","hard","solutions","curl","https","coder","company","expected","output","trying","connected","port","requires","connection"]
hash: "aaaac02fa5151621fa9f7fe22238a9f1422fef10ab25a14130e10307383c0565"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -v \"https://coder.company.com/derp\"\n# Expected output:\n# *   Trying XXX.XXX.XXX.XXX\n# * Connected to https://coder.company.com (XXX.XXX.XXX.XXX) port 443 (#0)\n# DERP requires connection upgrade","chunkId":"admin/monitoring/health-check#derp"},{"kind":"code","literal":"Upgrade: derp","chunkId":"admin/monitoring/health-check#derp"},{"kind":"code","literal":"Upgrade: websocket","chunkId":"admin/monitoring/health-check#derp"},{"kind":"code","literal":"coderd","chunkId":"admin/monitoring/health-check#derp"},{"kind":"code","literal":"ip:port","chunkId":"admin/monitoring/health-check#derp"},{"kind":"flag","literal":"--derp-config-path","chunkId":"admin/monitoring/health-check#derp"},{"kind":"flag","literal":"--derp-force-websockets","chunkId":"admin/monitoring/health-check#derp"},{"kind":"flag","literal":"--derp-server-stun-addresses","chunkId":"admin/monitoring/health-check#derp"},{"kind":"value","literal":"tailscale.com","chunkId":"admin/monitoring/health-check#derp"}]
sources: [{"chunkId":"admin/monitoring/health-check#derp","url":"/docs/admin/monitoring/health-check#derp","anchor":"derp"}]
---

Describes the DERP health checks for the relay servers used to communicate with workspace agents. Lists warnings and errors for a node falling back to websocket (a possible misconfigured proxy), unhealthy nodes, no available DERP servers, no available STUN servers, and STUN returning different addresses (a sign of a hard NAT), with solutions for each.
