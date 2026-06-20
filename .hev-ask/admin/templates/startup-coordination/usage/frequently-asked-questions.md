---
id: "admin/templates/startup-coordination/usage#frequently-asked-questions"
title: "Usage"
heading: "Frequently Asked Questions"
group: "Administration"
order: 569
url: "/docs/admin/templates/startup-coordination/usage#frequently-asked-questions"
anchor: "frequently-asked-questions"
terms: ["frequently","asked","questions","answers","common","about","startup","coordination","spot","scripts","benefit","sleep","based","ordering","file","intermittent","failures","must","after","comments","reassurance","adds","minimal","overhead","tends","improve","times","units","parallel","unless","unsatisfied","dependencies","default","dependency","timeout","sync","state","memory","only","resets"]
hash: "6ccb24fc16626da84d30f58f4144f58b366ad79dd67919a15928c24c90ac1a09"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder exp sync start \"long-operation\" --timeout 10m","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"},{"kind":"code","literal":"sleep","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"},{"kind":"code","literal":"touch /tmp/startup-complete","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"},{"kind":"code","literal":"coder exp sync start","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"},{"kind":"code","literal":"timeout waiting for dependencies of unit \u003cunit_name\u003e","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"},{"kind":"value","literal":"e.g","chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions"}]
sources: [{"chunkId":"admin/templates/startup-coordination/usage#frequently-asked-questions","url":"/docs/admin/templates/startup-coordination/usage#frequently-asked-questions","anchor":"frequently-asked-questions"}]
---

Answers common questions about startup coordination: how to spot scripts that benefit (sleep-based ordering, file-based coordination, intermittent failures, must-run-after comments), reassurance that it adds minimal overhead and tends to improve startup times, how units run in parallel unless they have unsatisfied dependencies, the default per-dependency timeout, and that sync state is in-memory only and resets on restart.
