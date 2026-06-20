---
id: "admin/templates/startup-coordination/troubleshooting#common-issues"
title: "Troubleshooting"
heading: "Common Issues"
group: "Administration"
order: 565
url: "/docs/admin/templates/startup-coordination/troubleshooting#common-issues"
anchor: "common-issues"
terms: ["common","issues","covers","startup","coordination","problems","scripts","hanging","waiting","dependency","never","completes","review","script","verify","completion","called","trap","check","unit","status","failing","logs","confirm","coder","path","cycle","detected","errors","require","redesigning","dependencies","remove","command","error","declare","failed","cannot","adding","edge"]
hash: "5223ac44d258d1f5f86120b49aede41570f25030c736668d72324a4b9c4301c4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"command -v coder","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"error: declare dependency failed: cannot add dependency: adding edge for unit \"bar\": failed to add dependency\nadding edge (bar -\u003e foo): cycle detected","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"/tmp/coder-script-*.log","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"set -x","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"coder exp sync complete \u003cunit\u003e","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"coder exp sync status \u003cunit\u003e","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"code","literal":"$PATH","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"},{"kind":"value","literal":"e.g","chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues"}]
sources: [{"chunkId":"admin/templates/startup-coordination/troubleshooting#common-issues","url":"/docs/admin/templates/startup-coordination/troubleshooting#common-issues","anchor":"common-issues"}]
---

Covers common startup coordination problems: scripts hanging when waiting on a dependency that never completes (review the script log, verify completion is called via a trap, check unit status); scripts failing (review logs, confirm the Coder CLI is on the path); and cycle-detected errors that require redesigning dependencies to remove the cycle.
