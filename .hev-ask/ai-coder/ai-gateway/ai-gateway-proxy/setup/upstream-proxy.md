---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"
title: "Setup"
heading: "Upstream proxy"
group: "Run AI Coding Agents in Coder"
order: 824
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"
anchor: "upstream-proxy"
terms: ["upstream","proxy","explains","chaining","gateway","corporate","organizations","requiring","outbound","traffic","through","first","chain","tunneled","forwarded","while","mitm","provider","goes","notes","rebinding","caveats","supply","certificate","coder","http","8080","https","path","organization","requires","pass","configure","requests","note","must","tools","configured","connect","directly"]
hash: "3879e78b181e6792ef4041bddf8563da951d0f99c17a24d6136a8b13719bed36"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_UPSTREAM=http://\u003ccorporate-proxy-url\u003e:8080","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_UPSTREAM=https://\u003ccorporate-proxy-url\u003e:8080\nCODER_AI_GATEWAY_PROXY_UPSTREAM_CA=/path/to/corporate-ca.crt","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_UPSTREAM","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_UPSTREAM_CA","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"},{"kind":"flag","literal":"--ai-gateway-proxy-upstream","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"},{"kind":"flag","literal":"--ai-gateway-proxy-upstream-ca","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#upstream-proxy","anchor":"upstream-proxy"}]
---

Explains chaining AI Gateway Proxy to a corporate upstream proxy for organizations requiring all outbound traffic through it, with the AI Gateway Proxy first in the chain. Tunneled traffic is forwarded to the upstream proxy while MITM'd provider traffic goes to AI Gateway, and it notes DNS-rebinding caveats and how to supply the upstream proxy's CA certificate.
