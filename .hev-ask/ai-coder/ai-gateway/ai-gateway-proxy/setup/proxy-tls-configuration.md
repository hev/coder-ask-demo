---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"
title: "Setup"
heading: "Proxy TLS Configuration"
group: "Run AI Coding Agents in Coder"
order: 821
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"
anchor: "proxy-tls-configuration"
terms: ["proxy","configuration","distinguishes","listener","certificate","identifies","like","server","mitm","signs","dynamically","generated","certificates","notes","minimum","version","requirement","include","matching","hostname","obtain","trust","self","signed","corporate","coder","gateway","cert","file","path","flags","openssl","genrsa","4096","chmod","x509","days","subj","host","addext"]
hash: "8d4bca1a2b92fa44ffbe5b015cc62de67ec6f06b9965b77cf8904f5340f6fd51"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AI_GATEWAY_PROXY_TLS_CERT_FILE=/path/to/listener.crt\nCODER_AI_GATEWAY_PROXY_TLS_KEY_FILE=/path/to/listener.key\n# or via CLI flags:\n--ai-gateway-proxy-tls-cert-file=/path/to/listener.crt\n--ai-gateway-proxy-tls-key-file=/path/to/listener.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"},{"kind":"code","literal":"openssl genrsa -out listener.key 4096\nchmod 400 listener.key","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"},{"kind":"code","literal":"openssl req -new -x509 -days 365 \\\n  -key listener.key \\\n  -out listener.crt \\\n  -subj \"/CN=\u003cproxy-host\u003e\" \\\n  -addext \"subjectAltName=DNS:\u003cproxy-host\u003e,IP:\u003cproxy-ip\u003e\"","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"},{"kind":"code","literal":"\u003cproxy-host\u003e","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"},{"kind":"code","literal":"\u003cproxy-ip\u003e","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"},{"kind":"value","literal":"1.2","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#proxy-tls-configuration","anchor":"proxy-tls-configuration"}]
---

Distinguishes the proxy's TLS listener certificate (which identifies the proxy like any web server) from the MITM CA certificate (which signs dynamically generated certificates). It notes a minimum TLS version, the requirement that the certificate include a SAN matching the proxy hostname or IP, and how to obtain and trust the certificate via self-signed or corporate CA.
