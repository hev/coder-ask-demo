---
id: "ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"
title: "NS Jail on ECS"
heading: "Runtime and Permission Requirements for Running Agent Firewall in ECS"
group: "Run AI Coding Agents in Coder"
order: 687
url: "/docs/ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"
anchor: "runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"
terms: ["runtime","permission","requirements","running","agent","firewall","explains","resemble","kubernetes","setup","depend","node","amazon","linux","nodes","enforced","seccomp","profile","hard","modify","both","system","admin","network","capabilities","must","granted","nsjail","shows","terraform","task","definition","capability","configuration","container","definitions","jsonencode","name","coder","image"]
hash: "64b47814482c3ad1f9b561251900b38f28c6067c0962e99317917500699f33fb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"container_definitions = jsonencode([{\n  name      = \"coder-agent\"\n  image     = \"your-coder-agent-image\"\n\n  linuxParameters = {\n    capabilities = {\n      add = [\"NET_ADMIN\", \"SYS_ADMIN\"]\n    }\n  }\n}])","chunkId":"ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"},{"kind":"code","literal":"SYS_ADMIN","chunkId":"ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"},{"kind":"code","literal":"NET_ADMIN","chunkId":"ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"},{"kind":"code","literal":"linuxParameters","chunkId":"ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"}]
sources: [{"chunkId":"ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs","url":"/docs/ai-coder/agent-firewall/nsjail/ecs#runtime-and-permission-requirements-for-running-agent-firewall-in-ecs","anchor":"runtime-and-permission-requirements-for-running-agent-firewall-in-ecs"}]
---

Explains that ECS requirements resemble the Kubernetes setup and depend on the node OS, and that on Amazon Linux nodes the ECS-enforced seccomp profile is hard to modify, so both system-admin and network-admin capabilities must be granted for nsjail. Shows the Terraform task-definition capability configuration.
