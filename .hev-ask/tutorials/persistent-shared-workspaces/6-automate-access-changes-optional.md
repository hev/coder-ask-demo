---
id: "tutorials/persistent-shared-workspaces#6-automate-access-changes-optional"
title: "Persistent Shared Workspaces"
heading: "6. Automate access changes (optional)"
group: "Tutorials"
order: 2657
url: "/docs/tutorials/persistent-shared-workspaces#6-automate-access-changes-optional"
anchor: "6-automate-access-changes-optional"
terms: ["automate","access","changes","optional","frequent","rotation","integrate","share","remove","commands","external","tooling","such","pagerduty","hook","cron","script","rely","entirely","group","sync","sharing","once","membership","updates","automatically","identity","provider","coder","oncall","workspace","cases","call","shifts","like","opsgenie","bash","rotate","usage","outgoing"]
hash: "d5b76202ce5c4663990d89aab4e963eec3a02ac70064d12dc8b72543894fc345"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder sharing share oncall-sre/oncall-workspace --group sre-oncall","chunkId":"tutorials/persistent-shared-workspaces#6-automate-access-changes-optional"},{"kind":"code","literal":"sre-oncall","chunkId":"tutorials/persistent-shared-workspaces#6-automate-access-changes-optional"},{"kind":"value","literal":"e.g","chunkId":"tutorials/persistent-shared-workspaces#6-automate-access-changes-optional"}]
sources: [{"chunkId":"tutorials/persistent-shared-workspaces#6-automate-access-changes-optional","url":"/docs/tutorials/persistent-shared-workspaces#6-automate-access-changes-optional","anchor":"6-automate-access-changes-optional"}]
---

For frequent rotation, integrate the share/remove commands into external tooling (such as a PagerDuty hook or cron script) or rely entirely on IdP group sync, sharing with the group once so membership updates automatically as the identity provider changes the group.
