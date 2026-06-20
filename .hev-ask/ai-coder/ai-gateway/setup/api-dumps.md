---
id: "ai-coder/ai-gateway/setup#api-dumps"
title: "Setup"
heading: "API Dumps"
group: "Run AI Coding Agents in Coder"
order: 914
url: "/docs/ai-coder/ai-gateway/setup#api-dumps"
anchor: "api-dumps"
terms: ["dumps","describes","debugging","feature","provider","request","response","pairs","disk","configured","level","dump","directory","replaces","former","field","writing","subdirectories","sensitive","headers","redacted","warns","contain","potentially","data","should","only","short","diagnostic","sessions","protected","dumping","disabled","afterward","coder","server","gateway","base","name","anthropic"]
hash: "d7603594018381be9220b27d66941c7587f8ce6f0591b65df10dd5e4c4969681"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --ai-gateway-dump-dir=/var/lib/coder/ai-gateway-dumps","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"ai_gateway:\n  api_dump_dir: /var/lib/coder/ai-gateway-dumps","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"--ai-gateway-dump-dir","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"CODER_AI_GATEWAY_DUMP_DIR","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"DUMP_DIR","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"\u003cbase\u003e/\u003cprovider_name\u003e","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"\u003cbase\u003e","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"\u003cprovider_name\u003e","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"anthropic-corp","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"/var/lib/coder/ai-gateway-dumps","chunkId":"ai-coder/ai-gateway/setup#api-dumps"},{"kind":"code","literal":"/var/lib/coder/ai-gateway-dumps/anthropic-corp","chunkId":"ai-coder/ai-gateway/setup#api-dumps"}]
sources: [{"chunkId":"ai-coder/ai-gateway/setup#api-dumps","url":"/docs/ai-coder/ai-gateway/setup#api-dumps","anchor":"api-dumps"}]
---

Describes a debugging feature that dumps provider request/response pairs to disk, configured with a top-level dump directory that replaces the former per-provider field, writing per-provider subdirectories with sensitive headers redacted. It warns that dumps contain raw, potentially sensitive data and should be used only for short diagnostic sessions with the directory protected and dumping disabled afterward.
