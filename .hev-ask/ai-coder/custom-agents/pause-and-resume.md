---
id: "ai-coder/custom-agents#pause-and-resume"
title: "Custom Agents"
heading: "Pause and resume"
group: "Run AI Coding Agents in Coder"
order: 934
url: "/docs/ai-coder/custom-agents#pause-and-resume"
anchor: "pause-and-resume"
terms: ["pause","resume","describes","enabling","custom","agents","turning","state","persistence","agentapi","module","conversation","history","saved","restored","across","cycles","notes","template","also","needs","persistent","storage","sufficient","graceful","shutdown","timeout","source","registry","coder","version","agent","main","enable","true","support","task","enablestatepersistence","saves","restores"]
hash: "b9a24f136e2ade701fda8fee68613ec02b2151ae736073cf29eb0f86aedfbdfc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"agentapi\" {\n  source                   = \"registry.coder.com/coder/agentapi/coder\"\n  version                  = \"\u003e= 2.2.0\"\n  agent_id                 = coder_agent.main.id\n  enable_state_persistence = true\n  # ...\n}","chunkId":"ai-coder/custom-agents#pause-and-resume"},{"kind":"code","literal":"enable_state_persistence = true","chunkId":"ai-coder/custom-agents#pause-and-resume"}]
sources: [{"chunkId":"ai-coder/custom-agents#pause-and-resume","url":"/docs/ai-coder/custom-agents#pause-and-resume","anchor":"pause-and-resume"}]
---

Describes enabling pause and resume for custom agents by turning on state persistence on the AgentAPI module so conversation history is saved and restored across cycles, and notes the template also needs persistent storage and a sufficient graceful shutdown timeout.
