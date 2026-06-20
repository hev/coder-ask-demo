---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations"
title: "Setup"
heading: "Security Considerations"
group: "Run AI Coding Agents in Coder"
order: 822
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations"
anchor: "security-considerations"
terms: ["security","considerations","warns","proxy","must","stay","trusted","network","never","exposed","publicly","since","coder","token","sent","credentials","initial","connection","recommends","protecting","internal","only","terminating","load","balancer","explains","connections","private","reserved","ranges","blocked","default","access","exempted","additional","cidrs","allowable","gateway","allowed","flag"]
hash: "3b3358cb793bb0793f75b1244fb176b9f913e9dc1f706dad197745c65739500a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_ALLOWED_PRIVATE_CIDRS=10.0.0.0/8,172.16.0.0/12\n# or via CLI flag:\n--ai-gateway-proxy-allowed-private-cidrs=10.0.0.0/8,172.16.0.0/12","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_ALLOWED_PRIVATE_CIDRS","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations"},{"kind":"flag","literal":"--ai-gateway-proxy-allowed-private-cidrs","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#security-considerations","anchor":"security-considerations"}]
---

Warns that the proxy must stay on a trusted network and never be exposed publicly, since the Coder token is sent in proxy credentials over the initial connection. It recommends protecting that connection with TLS, an internal-only network, or a TLS-terminating load balancer, and explains that connections to private/reserved IP ranges are blocked by default with the access URL exempted and additional internal CIDRs allowable.
