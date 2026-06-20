---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"
title: "Setup"
heading: "CA Certificate"
group: "Run AI Coding Agents in Coder"
order: 818
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"
anchor: "ca-certificate"
terms: ["certificate","covers","obtaining","proxy","uses","sign","certificates","during","mitm","interception","either","dedicated","self","signed","intermediate","issued","corporate","clients","already","trust","stresses","securing","private","public","downloaded","must","connections","fail","openssl","genrsa","4096","chmod","x509","days","3650","subj","gateway","coder","cert","file"]
hash: "39cd397656098bd7585e941847d2ffa7a97db79f50543cbc9ae8785575eec25b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"openssl genrsa -out ca.key 4096\nchmod 400 ca.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"},{"kind":"code","literal":"openssl req -new -x509 -days 3650 \\\n  -key ca.key \\\n  -out ca.crt \\\n  -subj \"/CN=AI Gateway Proxy CA\"","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_CERT_FILE=/path/to/ca.crt\nCODER_AI_GATEWAY_PROXY_KEY_FILE=/path/to/ca.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"},{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_CERT_FILE=/path/to/intermediate-ca.crt\nCODER_AI_GATEWAY_PROXY_KEY_FILE=/path/to/intermediate-ca.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"},{"kind":"code","literal":"https://\u003ccoder-url\u003e/api/v2/aibridge/proxy/ca-cert.pem","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#ca-certificate","anchor":"ca-certificate"}]
---

Covers obtaining the CA certificate the proxy uses to sign certificates during MITM interception, via either a dedicated self-signed CA or an intermediate issued by a corporate CA that clients already trust. It stresses securing the private key, where the public certificate can be downloaded, and that clients must trust the CA or connections fail.
