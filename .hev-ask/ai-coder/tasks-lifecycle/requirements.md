---
id: "ai-coder/tasks-lifecycle#requirements"
title: "Task Lifecycle"
heading: "Requirements"
group: "Run AI Coding Agents in Coder"
order: 973
url: "/docs/ai-coder/tasks-lifecycle#requirements"
anchor: "requirements"
terms: ["requirements","details","template","pause","resume","persistent","storage","survives","stop","start","session","agentapi","state","lost","compatible","agent","module","version","enables","persistence","through","base","sufficiently","long","graceful","shutdown","timeout","script","capture","snapshots","save","before","container","terminated","claude","code","source","registry","coder","minimum"]
hash: "0ea993f73fcdc5c548b33250b86b9cd0cc149936703626a1c4ab8bf87ef46c10"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"claude-code\" {\n  source   = \"registry.coder.com/coder/claude-code/coder\"\n  version  = \"\u003e= 4.8.0\" # Minimum version with pause/resume support\n  agent_id = coder_agent.main.id\n  # ...\n}","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"resource \"docker_container\" \"workspace\" {\n  # Both attributes are needed for graceful shutdown.\n  destroy_grace_seconds = 300 # 5 minutes\n  stop_timeout          = 300\n  stop_signal           = \"SIGINT\"\n  # ...\n}","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"resource \"kubernetes_pod\" \"main\" {\n  timeouts {\n    delete = \"6m\" # Must exceed the grace period below.\n  }\n  spec {\n    termination_grace_period_seconds = 300 # 5 minutes\n  }\n}","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"enable_state_persistence = true","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"enable_state_persistence","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"false","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"claude-code","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"true","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"docker_container","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"code","literal":"kubernetes_pod","chunkId":"ai-coder/tasks-lifecycle#requirements"},{"kind":"value","literal":"4.8.0","chunkId":"ai-coder/tasks-lifecycle#requirements"}]
sources: [{"chunkId":"ai-coder/tasks-lifecycle#requirements","url":"/docs/ai-coder/tasks-lifecycle#requirements","anchor":"requirements"}]
---

Details the template requirements for pause and resume: persistent storage that survives stop/start so session and AgentAPI state are not lost, a compatible agent module version that enables state persistence through the AgentAPI base module, and a sufficiently long graceful shutdown timeout so the shutdown script can capture log snapshots and save state before the container is terminated.
