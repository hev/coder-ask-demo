---
id: "ai-coder/usage-data-reporting"
title: "Usage Data Reporting"
heading: null
group: "Run AI Coding Agents in Coder"
order: 980
url: "/docs/ai-coder/usage-data-reporting"
anchor: null
terms: ["explains","governance","reports","usage","data","coder","billing","server","reporting","sending","only","deployment","counts","consumed","agent","workspace","builds","seats","user","identifiable","information","also","shared","based","partner","describes","required","outbound","connectivity","approximate","interval","monitor","logs","example","successful","failed","requests","payload","gapped","legally"]
hash: "cedff6416f9369bac555fe1a562a55364fce15c5ed7a150cb4ac09143d6487aa"
mode: "agent-primary"
facts: [{"kind":"code","literal":"[debu] published usage events to tallyman accepted=5 rejected=0","chunkId":"ai-coder/usage-data-reporting"},{"kind":"code","literal":"[warn] failed to send publish request to tallyman count=5 error=\"Post \\\"https://tallyman-prod.coder.com/api/v1/events/ingest\\\": dial tcp: lookup tallyman-prod.coder.com: no such host\"","chunkId":"ai-coder/usage-data-reporting"},{"kind":"code","literal":"https://tallyman-prod.coder.com","chunkId":"ai-coder/usage-data-reporting"},{"kind":"code","literal":"coderd","chunkId":"ai-coder/usage-data-reporting"},{"kind":"code","literal":"CODER_LOG_FILTER=.*","chunkId":"ai-coder/usage-data-reporting"},{"kind":"flag","literal":"-l---log-filter","chunkId":"ai-coder/usage-data-reporting"},{"kind":"value","literal":"metronome.com","chunkId":"ai-coder/usage-data-reporting"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/usage-data-reporting"},{"kind":"value","literal":"coder.com","chunkId":"ai-coder/usage-data-reporting"}]
sources: [{"chunkId":"ai-coder/usage-data-reporting","url":"/docs/ai-coder/usage-data-reporting","anchor":null}]
---

Explains that the AI Governance Add-On reports usage data to Coder's billing server for billing and reporting, sending only the deployment ID with counts of consumed agent workspace builds and AI governance seats, and no user-identifiable information, also shared with a usage-based billing partner. It describes the required outbound connectivity, the approximate reporting interval, how to monitor it in logs, example successful and failed requests and payload, and that air-gapped or legally restricted deployments can contact Coder for alternatives.
