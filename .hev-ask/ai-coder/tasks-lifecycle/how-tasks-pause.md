---
id: "ai-coder/tasks-lifecycle#how-tasks-pause"
title: "Task Lifecycle"
heading: "How tasks pause"
group: "Run AI Coding Agents in Coder"
order: 971
url: "/docs/ai-coder/tasks-lifecycle#how-tasks-pause"
anchor: "how-tasks-pause"
terms: ["tasks","pause","explains","ways","auto","workspace","idle","timeout","expires","template","existing","activity","bump","settings","manual","both","stopping","freeing","compute","while","persistent","storage","remains","also","notes","agent","extends","deadline","just","like","connections","prevent","works","default","coder","task","stop","start","defaultttl","activitybump"]
hash: "5b6e841f7afe79eabe7247fe93ca4cb20edc6b73a7ebc8f37b85705087a8452b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"default_ttl","chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause"},{"kind":"code","literal":"activity_bump","chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause"},{"kind":"code","literal":"coder task pause","chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause"},{"kind":"code","literal":"coder stop","chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause"},{"kind":"code","literal":"coder start","chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause"}]
sources: [{"chunkId":"ai-coder/tasks-lifecycle#how-tasks-pause","url":"/docs/ai-coder/tasks-lifecycle#how-tasks-pause","anchor":"how-tasks-pause"}]
---

Explains the two ways tasks pause: auto-pause when the workspace idle timeout expires using the template's existing TTL and activity-bump settings, and manual pause via CLI, API, or the UI, both stopping the workspace and freeing compute while persistent storage remains. It also notes that agent activity extends the workspace deadline just like SSH or IDE connections to prevent auto-pause while the agent works.
