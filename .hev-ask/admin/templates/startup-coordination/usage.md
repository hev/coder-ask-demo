---
id: "admin/templates/startup-coordination/usage"
title: "Usage"
heading: null
group: "Administration"
order: 567
url: "/docs/admin/templates/startup-coordination/usage"
anchor: null
terms: ["explains","startup","coordination","built","around","units","declared","coder","script","resources","sync","command","agent","maintains","memory","directed","acyclic","graph","start","blocks","until","unit","dependencies","complete","name","note","feature","experimental","change","without","notice","future","releases","concept","declare","workspace","template","coderscript","starts","keeps"]
hash: "07a0f50cc02453534669329e096a258834b4ece09d0c960cd32d30c656592275"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder exp sync","chunkId":"admin/templates/startup-coordination/usage"},{"kind":"code","literal":"coder_script","chunkId":"admin/templates/startup-coordination/usage"},{"kind":"code","literal":"coder exp sync start $UNIT_NAME","chunkId":"admin/templates/startup-coordination/usage"}]
sources: [{"chunkId":"admin/templates/startup-coordination/usage","url":"/docs/admin/templates/startup-coordination/usage","anchor":null}]
---

Explains that startup coordination is built around units declared in coder_script resources via the sync command; the agent maintains an in-memory directed acyclic graph of units and the start command blocks until a unit's dependencies are complete.
