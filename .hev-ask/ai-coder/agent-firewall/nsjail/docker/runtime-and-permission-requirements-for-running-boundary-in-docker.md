---
id: "ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"
title: "NS Jail on Docker"
heading: "Runtime and Permission Requirements for Running Boundary in Docker"
group: "Run AI Coding Agents in Coder"
order: 685
url: "/docs/ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"
anchor: "runtime-and-permission-requirements-for-running-boundary-in-docker"
terms: ["runtime","permission","requirements","running","boundary","docker","describes","three","configurations","nsjail","default","runc","network","admin","capability","possibly","needing","seccomp","changes","system","testing","only","powerful","discouraged","production","sysbox","clone","section","linux","capabilities","required","agent","firewall","inside","container","vary","depending","profile","capnetadmin","requires"]
hash: "3961a6df2956c969c9556634a8c15ed234a268b1435730e8517464ffc1038044"
mode: "agent-primary"
facts: [{"kind":"code","literal":"runc","chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"},{"kind":"code","literal":"CAP_NET_ADMIN","chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"},{"kind":"code","literal":"clone","chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"},{"kind":"code","literal":"CAP_SYS_ADMIN","chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"},{"kind":"code","literal":"sysbox-runc","chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker"}]
sources: [{"chunkId":"ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker","url":"/docs/ai-coder/agent-firewall/nsjail/docker#runtime-and-permission-requirements-for-running-boundary-in-docker","anchor":"runtime-and-permission-requirements-for-running-boundary-in-docker"}]
---

Describes three Docker runtime configurations for nsjail: the default runc runtime with network-admin capability (possibly needing seccomp changes), the default runtime with system-admin capability for testing only (powerful and discouraged in production), and the sysbox-runc runtime with only network-admin capability and no seccomp changes.
