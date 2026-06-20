---
id: "ai-coder/agent-firewall#audit-logs"
title: "Agent Firewall"
heading: "Audit Logs"
group: "Run AI Coding Agents in Coder"
order: 671
url: "/docs/ai-coder/agent-firewall#audit-logs"
anchor: "audit-logs"
terms: ["audit","logs","explains","agent","firewall","streams","allow","deny","policy","decisions","http","requests","control","plane","distinct","local","application","records","decision","response","status","lists","fields","entry","notes","version","requirements","shows","collect","aggregation","systems","like","grafana","loki","boundary","level","example","workspace","name","owner"]
hash: "00382f956ff3a4126be57a9a904f11e1fd09846535bbc06760ba25f44e4fb8f0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"boundary","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"log_level","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"api.example.com","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"decision=allow","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"decision","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"allow","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"deny","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"workspace_id","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"workspace_name","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"owner","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"template_id","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"template_version_id","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"http_method","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"http_url","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"event_time","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"code","literal":"matched_rule","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"value","literal":"v2.30","chunkId":"ai-coder/agent-firewall#audit-logs"},{"kind":"value","literal":"v0.5.2","chunkId":"ai-coder/agent-firewall#audit-logs"}]
sources: [{"chunkId":"ai-coder/agent-firewall#audit-logs","url":"/docs/ai-coder/agent-firewall#audit-logs","anchor":"audit-logs"}]
---

Explains that Agent Firewall streams audit logs of its allow/deny policy decisions for HTTP requests to the control plane, distinct from local application logs. It records the decision but not the response status, lists the fields in each audit-log entry, notes version requirements, and shows how to collect logs via aggregation systems like Grafana Loki.
