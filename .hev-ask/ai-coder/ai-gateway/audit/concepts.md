---
id: "ai-coder/ai-gateway/audit#concepts"
title: "Auditing AI Sessions"
heading: "Concepts"
group: "Run AI Coding Agents in Coder"
order: 826
url: "/docs/ai-coder/ai-gateway/audit#concepts"
anchor: "concepts"
terms: ["concepts","defines","auditing","vocabulary","interception","single","request","response","pair","thread","multi","part","interaction","beginning","human","prompt","drives","agentic","loop","repeated","tool","call","cycle","until","model","respond","session","groups","threads","client","provided","some","clients","supply","automatically","others","term","definition","intercepted","between"]
hash: "ae7b805b6bf14815cdf1f3a6a02b66cf84b8dc7cf2374279c34a330f22d01138"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/ai-gateway/audit#concepts","url":"/docs/ai-coder/ai-gateway/audit#concepts","anchor":"concepts"}]
---

Defines the auditing vocabulary: an interception is a single request/response pair; a thread is a multi-part interaction beginning with a human prompt that drives an agentic loop; the agentic loop is the repeated tool-call cycle until the model can respond; and a session groups threads by a client-provided key that some clients supply automatically and others do not.
