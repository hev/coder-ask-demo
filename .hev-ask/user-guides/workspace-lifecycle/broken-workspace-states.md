---
id: "user-guides/workspace-lifecycle#broken-workspace-states"
title: "Workspace Lifecycle"
heading: "Broken workspace states"
group: "User Guides"
order: 2854
url: "/docs/user-guides/workspace-lifecycle#broken-workspace-states"
anchor: "broken-workspace-states"
terms: ["broken","workspace","states","explains","enter","during","build","failed","provisioning","resources","fails","usually","mismatch","between","template","target","infrastructure","unhealthy","provision","agent","cannot","connect","misconfiguration","startup","scripts","terraform","apply","start","stop","errors","lead","state","call","correctly","computational","fail","becomes","most","often","caused"]
hash: "42a8b321a1fb5b2efcf725edd1da28fc1151e7fd0645557d8e8de9a635de4e86"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform apply","chunkId":"user-guides/workspace-lifecycle#broken-workspace-states"}]
sources: [{"chunkId":"user-guides/workspace-lifecycle#broken-workspace-states","url":"/docs/user-guides/workspace-lifecycle#broken-workspace-states","anchor":"broken-workspace-states"}]
---

Explains the two broken states a workspace can enter during a build: a failed build when provisioning resources fails, usually from a mismatch between the template and the target infrastructure, and an unhealthy workspace when resources provision but the agent cannot connect, usually from a misconfiguration in the agent or startup scripts.
