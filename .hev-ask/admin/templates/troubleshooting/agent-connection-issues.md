---
id: "admin/templates/troubleshooting#agent-connection-issues"
title: "Troubleshooting Templates"
heading: "Agent connection issues"
group: "Administration"
order: 574
url: "/docs/admin/templates/troubleshooting#agent-connection-issues"
anchor: "agent-connection-issues"
terms: ["agent","connection","issues","covers","diagnosing","connect","meaning","init","script","failed","resource","general","steps","like","ensuring","download","tool","installed","confirming","reach","coder","access","inspecting","startup","shutdown","logs","also","notes","reverse","proxy","websocket","forwarding","possible","cause","myworkspace","waiting","curl","wget","busybox","kubectl"]
hash: "4bb2316a20d77bd38db2dce63cb31a21bbbf50f9fb04e021c9df7a286f3a5660"
mode: "agent-primary"
facts: [{"kind":"code","literal":"$ coder ssh myworkspace\n⢄⡱ Waiting for connection from [agent]...","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"curl","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"wget","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"busybox","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"kubectl exec","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"docker exec","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"/tmp/coder-agent.log","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"/tmp/coder-startup-script.log","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"code","literal":"/tmp/coder-shutdown-script.log","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/troubleshooting#agent-connection-issues"},{"kind":"value","literal":"e.g","chunkId":"admin/templates/troubleshooting#agent-connection-issues"}]
sources: [{"chunkId":"admin/templates/troubleshooting#agent-connection-issues","url":"/docs/admin/templates/troubleshooting#agent-connection-issues","anchor":"agent-connection-issues"}]
---

Covers diagnosing an agent that won't connect (meaning the agent or init script failed on the resource), with general steps like ensuring a download tool is installed, confirming the resource can reach the Coder access URL, and inspecting agent and startup/shutdown script logs; also notes reverse-proxy websocket forwarding as a possible cause.
