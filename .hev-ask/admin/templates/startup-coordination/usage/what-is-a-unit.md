---
id: "admin/templates/startup-coordination/usage#what-is-a-unit"
title: "Usage"
heading: "What is a unit?"
group: "Administration"
order: 571
url: "/docs/admin/templates/startup-coordination/usage#what-is-a-unit"
anchor: "what-is-a-unit"
terms: ["unit","defines","named","phase","work","typically","script","init","task","declare","dependencies","other","units","create","explicit","ordering","must","registered","before","completion","referenced","registration","form","cycles","corresponding","initialization","creating","workspace","marked","complete","cyclic","attempting","dependency","result","error"]
hash: "aff6ebe16ed9339bc9765ae6f46d3cdcd4333ef81e664c77d46a6f599e43721b"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"admin/templates/startup-coordination/usage#what-is-a-unit","url":"/docs/admin/templates/startup-coordination/usage#what-is-a-unit","anchor":"what-is-a-unit"}]
---

Defines a unit as a named phase of work (typically a script or init task) that may declare dependencies on other units to create explicit ordering; units must be registered before completion, may be referenced as dependencies before registration, and must not form cycles.
