---
id: "ai-coder/agents/models#credential-selection"
title: "Models"
heading: "Credential selection"
group: "Run AI Coding Agents in Coder"
order: 741
url: "/docs/ai-coder/agents/models#credential-selection"
anchor: "credential-selection"
terms: ["credential","selection","explains","coder","picks","credentials","provider","request","user","personal","byok","enabled","saved","otherwise","centralized","neither","exists","unavailable","governed","global","gateway","setting","rather","flags","agents","providers","configured","administrators","keys","entered","deployment","controlled","policy","users","save","disabled","ignored","cannot","update","selects"]
hash: "5c67ebb54c154248b2358b85eb162840b46e9edc4fda188698d7a08009ba0d47"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/models#credential-selection","url":"/docs/ai-coder/agents/models#credential-selection","anchor":"credential-selection"}]
---

Explains how Coder picks which credentials to use per provider request: a user's personal key when BYOK is enabled and saved, otherwise centralized provider credentials, and if neither exists the provider is unavailable to that user. BYOK is governed by the global AI Gateway setting rather than per-provider flags.
