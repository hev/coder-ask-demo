---
id: "admin/templates/extending-templates/agent-metadata#managing-the-database-load"
title: "Agent Metadata"
heading: "Managing the database load"
group: "Administration"
order: 414
url: "/docs/admin/templates/extending-templates/agent-metadata#managing-the-database-load"
anchor: "managing-the-database-load"
terms: ["managing","database","load","warns","agent","metadata","create","significant","write","gives","formula","estimate","writes","second","count","running","agents","average","interval","advises","tuning","intervals","avoid","overwhelming","unlogged","workspace","notify","generate","overwhelm","coder","careful","approximate","calculated","metadatacount","numrunningagents","metadataavginterval","example","snippets","seconds","expect"]
hash: "d15b14ba697ea107792740f917f95fab0f5f9abd903b04cb50608149e5001a67"
mode: "agent-primary"
facts: [{"kind":"code","literal":"(metadata_count * num_running_agents * 2) / metadata_avg_interval","chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load"},{"kind":"code","literal":"(10 * 6 * 2) / 4","chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load"},{"kind":"code","literal":"UNLOGGED","chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load"},{"kind":"code","literal":"workspace_agent_metadata","chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load"},{"kind":"code","literal":"NOTIFY","chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load"}]
sources: [{"chunkId":"admin/templates/extending-templates/agent-metadata#managing-the-database-load","url":"/docs/admin/templates/extending-templates/agent-metadata#managing-the-database-load","anchor":"managing-the-database-load"}]
---

Warns that agent metadata can create significant database write load and gives a formula to estimate writes per second from the metadata count, running agents, and average interval; advises tuning intervals to avoid overwhelming the database.
