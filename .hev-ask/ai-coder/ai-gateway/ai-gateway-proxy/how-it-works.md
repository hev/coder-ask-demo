---
id: "ai-coder/ai-gateway/ai-gateway-proxy#how-it-works"
title: "AI Gateway Proxy"
heading: "How it works"
group: "Run AI Coding Agents in Coder"
order: 814
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy#how-it-works"
anchor: "how-it-works"
terms: ["works","describes","proxy","modes","mitm","mode","decrypts","https","allowlisted","provider","domains","configured","certificate","forwards","gateway","while","tunnel","passes","other","traffic","through","without","decryption","clients","authenticate","supplying","their","coder","token","credentials","operates","depending","destination","middle","intercepts","requests","authentication","auditing","routing","supports"]
hash: "7b5b5ec26cf0e261f83a54df6b96cf077aaad229ea6b08f7b26739cb28d757bc"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy#how-it-works","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy#how-it-works","anchor":"how-it-works"}]
---

Describes the proxy's two modes: MITM mode decrypts HTTPS to allowlisted AI provider domains using a configured CA certificate and forwards them to AI Gateway, while tunnel mode passes all other traffic through without decryption. Clients authenticate by supplying their Coder token in the proxy credentials.
