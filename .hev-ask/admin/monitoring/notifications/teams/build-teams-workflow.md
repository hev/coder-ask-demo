---
id: "admin/monitoring/notifications/teams#build-teams-workflow"
title: "Microsoft Teams Notifications"
heading: "Build Teams Workflow"
group: "Administration"
order: 273
url: "/docs/admin/monitoring/notifications/teams#build-teams-workflow"
anchor: "build-teams-workflow"
terms: ["build","teams","workflow","walks","through","building","three","steps","configuring","public","webhook","trigger","parsing","incoming","json","notification","payload","given","schema","posting","adaptive","card","chat","notes","coder","action","format","must","adapted","there","straightforward","loop","user","email","actions","actionset","openurl","label","title","process"]
hash: "c7e4c9012ffa187f231eedcbf4659963848db195915ab8608b1fb4b7dab1e2dd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"user_email","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"actions","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"ActionSet","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"Action.OpenUrl","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"label","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"title","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"},{"kind":"code","literal":"for-each","chunkId":"admin/monitoring/notifications/teams#build-teams-workflow"}]
sources: [{"chunkId":"admin/monitoring/notifications/teams#build-teams-workflow","url":"/docs/admin/monitoring/notifications/teams#build-teams-workflow","anchor":"build-teams-workflow"}]
---

Walks through building the Teams workflow in three steps: configuring a public webhook trigger, parsing the incoming JSON notification payload with a given schema, and posting an Adaptive Card to a chat. Notes the Coder action format must be adapted to the Adaptive Card schema and that there is no straightforward per-action loop.
