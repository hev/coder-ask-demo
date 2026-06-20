---
id: "admin/templates/extending-templates/process-priority#environment-variables"
title: "Improving Agent Resiliency"
heading: "Environment variables"
group: "Administration"
order: 483
url: "/docs/admin/templates/extending-templates/process-priority#environment-variables"
anchor: "environment-variables"
terms: ["environment","variables","documents","configure","process","priority","management","workspace","container","host","rather","agent","resource","enable","feature","present","absent","value","optional","explicit","score","nice","values","plus","computes","defaults","coder","proc","prio","mgmt","1000","launches","binary","these","must","coderagent","block","reads","startup","variable"]
hash: "9d9e01b5a1d6d50e022ddf0565c8be8ee4b086a6f01d206840efe043421bc945"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_agent","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"env","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"CODER_PROC_PRIO_MGMT","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"CODER_PROC_OOM_SCORE","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"oom_score_adj","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"-1000","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"1000","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"CODER_PROC_NICE_SCORE","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"-20","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"19","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"},{"kind":"code","literal":"998","chunkId":"admin/templates/extending-templates/process-priority#environment-variables"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-priority#environment-variables","url":"/docs/admin/templates/extending-templates/process-priority#environment-variables","anchor":"environment-variables"}]
---

Documents the environment variables that configure process priority management, set on the workspace container or host rather than in the agent resource: one to enable the feature (present/absent, not its value) and optional explicit OOM-score and nice-score values, plus how the agent computes defaults for each when they are not set.
