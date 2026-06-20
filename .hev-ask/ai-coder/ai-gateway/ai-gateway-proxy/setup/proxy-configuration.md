---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"
title: "Setup"
heading: "Proxy Configuration"
group: "Run AI Coding Agents in Coder"
order: 820
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"
anchor: "proxy-configuration"
terms: ["proxy","configuration","explains","disabled","default","enabled","server","flags","requiring","both","certificate","private","start","optional","listener","whose","must","include","matching","subject","alternative","name","only","allowlisted","provider","domains","intercepted","forwarded","other","traffic","tunneled","untouched","coder","gateway","true","cert","file","path","anthropic","openai"]
hash: "ded5752766bdad75d7bc4e41bc9bb9f3c8426e411b96c8ef190bb82b001c2b86"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AI_GATEWAY_ENABLED=true \\\nCODER_AI_GATEWAY_PROXY_ENABLED=true \\\nCODER_AI_GATEWAY_PROXY_CERT_FILE=/path/to/ca.crt \\\nCODER_AI_GATEWAY_PROXY_KEY_FILE=/path/to/ca.key \\\ncoder server\n# or via CLI flags:\ncoder server \\\n  --ai-gateway-enabled=true \\\n  --ai-gateway-proxy-enabled=true \\\n  --ai-gateway-proxy-cert-file=/path/to/ca.crt \\\n  --ai-gateway-proxy-key-file=/path/to/ca.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_TLS_CERT_FILE=/path/to/listener.crt\nCODER_AI_GATEWAY_PROXY_TLS_KEY_FILE=/path/to/listener.key\n# or via CLI flags:\n--ai-gateway-proxy-tls-cert-file=/path/to/listener.crt\n--ai-gateway-proxy-tls-key-file=/path/to/listener.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"code","literal":"api.anthropic.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"code","literal":"api.openai.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"code","literal":"api.individual.githubcopilot.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"value","literal":"www.anthropic.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"value","literal":"openai.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"},{"kind":"value","literal":"github.com","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-configuration","anchor":"proxy-configuration"}]
---

Explains that the proxy is disabled by default and is enabled via server configuration or CLI flags, requiring both a certificate and private key to start, with optional TLS on the listener whose certificate must include a matching Subject Alternative Name. Only the allowlisted provider domains are intercepted and forwarded; all other traffic is tunneled untouched.
