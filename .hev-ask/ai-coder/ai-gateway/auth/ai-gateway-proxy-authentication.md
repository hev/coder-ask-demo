---
id: "ai-coder/ai-gateway/auth#ai-gateway-proxy-authentication"
title: "Authentication"
heading: "AI Gateway Proxy authentication"
group: "Run AI Coding Agents in Coder"
order: 834
url: "/docs/ai-coder/ai-gateway/auth#ai-gateway-proxy-authentication"
anchor: "ai-gateway-proxy-authentication"
terms: ["gateway","proxy","authentication","notes","tools","without","configurable","base","urls","intercepts","traffic","coder","token","supplied","through","client","also","needing","trust","certificate","export","https","login","host","8888","support","forwards","machine","needs","full","setup","refer"]
hash: "c8d7e90bb923583c9851b90cd2c47f4efe2e11194086e91827f89dce6e443bed"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export HTTPS_PROXY=\"https://coder:$(coder login token)@\u003cproxy-host\u003e:8888\"","chunkId":"ai-coder/ai-gateway/auth#ai-gateway-proxy-authentication"}]
sources: [{"chunkId":"ai-coder/ai-gateway/auth#ai-gateway-proxy-authentication","url":"/docs/ai-coder/ai-gateway/auth#ai-gateway-proxy-authentication","anchor":"ai-gateway-proxy-authentication"}]
---

Notes that for tools without configurable base URLs, AI Gateway Proxy intercepts traffic and the Coder token is supplied through the proxy URL, with the client also needing to trust the proxy's CA certificate.
