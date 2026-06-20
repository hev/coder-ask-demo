---
id: "ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"
title: "NS Jail on Docker"
heading: "Docker Seccomp Profile Considerations"
group: "Run AI Coding Agents in Coder"
order: 684
url: "/docs/ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"
anchor: "docker-seccomp-profile-considerations"
terms: ["docker","seccomp","profile","considerations","explains","default","often","blocks","syscall","agent","firewall","needs","create","unprivileged","network","namespaces","fails","start","walks","through","overriding","allow","rule","running","container","custom","minimal","capability","names","clone","action","scmp","admin","security","json","test","bash","github","frequently","required"]
hash: "a8aeeab74a9ed6665c71525e52736ecde81eb478da899bc57190021e11bd83bb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n    \"names\": [\"clone\"],\n    \"action\": \"SCMP_ACT_ALLOW\"\n}","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"code","literal":"docker run -it \\\n  --cap-add=NET_ADMIN \\\n  --security-opt seccomp=seccomp-v25.0.13.json \\\n  test bash","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"code","literal":"clone","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"code","literal":"CAP_NET_ADMIN","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"value","literal":"github.com","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"value","literal":"v25.0.13","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"value","literal":"default.json","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"},{"kind":"value","literal":"seccomp-v25.0.13.json","chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations"}]
sources: [{"chunkId":"ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations","url":"/docs/ai-coder/agent-firewall/nsjail/docker#docker-seccomp-profile-considerations","anchor":"docker-seccomp-profile-considerations"}]
---

Explains that Docker's default seccomp profile often blocks the syscall Agent Firewall needs to create unprivileged network namespaces, so the firewall fails to start, and walks through overriding the seccomp profile with an allow rule and running the container with the custom profile and minimal capability.
