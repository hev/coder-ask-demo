---
id: "ai-coder/agents/architecture#scaling-and-resource-impact"
title: "Architecture"
heading: "Scaling and resource impact"
group: "Run AI Coding Agents in Coder"
order: 713
url: "/docs/ai-coder/agents/architecture#scaling-and-resource-impact"
anchor: "scaling-and-resource-impact"
terms: ["scaling","resource","impact","notes","control","plane","overhead","coder","agents","minimal","because","heavy","work","happens","elsewhere","inference","runs","provider","builds","tests","workspace","compute","mainly","proxies","streaming","responses","dispatches","tool","calls","computation","external","infrastructure","file","primarily","existing","network","connections"]
hash: "53d192c88a6d5410e3a5da936828b49ecbcaafe70f657e3ce99b54a1611ad56a"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/architecture#scaling-and-resource-impact","url":"/docs/ai-coder/agents/architecture#scaling-and-resource-impact","anchor":"scaling-and-resource-impact"}]
---

Notes that control-plane overhead for Coder Agents is minimal because heavy work happens elsewhere: inference runs on the provider, builds and tests run on workspace compute, and the control plane mainly proxies streaming responses and dispatches tool calls.
