---
id: "reference/cli/schedule_extend#description"
title: "schedule extend"
heading: "Description"
group: "Reference"
order: 2290
url: "/docs/reference/cli/schedule_extend#description"
anchor: "description"
terms: ["description","explains","stop","time","calculated","must","least","minutes","future","limited","template","maximum","runtime","example","extends","workspace","deadline","restrict","coder","schedule","extend"]
hash: "fc42fb4c8481730534ca40a1d0eb06818a78fc7d244ead18d21fd7c695fe5243"
mode: "source-primary"
facts: [{"kind":"code","literal":"Extends the workspace deadline.\n  * The new stop time is calculated from *now*.\n  * The new stop time must be at least 30 minutes in the future.\n  * The workspace template may restrict the maximum workspace runtime.\n\n $ coder schedule extend my-workspace 90m","chunkId":"reference/cli/schedule_extend#description"}]
sources: [{"chunkId":"reference/cli/schedule_extend#description","url":"/docs/reference/cli/schedule_extend#description","anchor":"description"}]
---

Explains that the new stop time is calculated from now, must be at least 30 minutes in the future, and may be limited by the template's maximum runtime, with an example.
