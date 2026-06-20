---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting"
title: "Setup"
heading: "Troubleshooting"
group: "Run AI Coding Agents in Coder"
order: 823
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","addresses","verification","failures","occur","coder","access","uses","https","proxy","cannot","trust","certificate","served","there","typically","self","signed","internal","signing","system","store","host","running","restart","warn","read","response","mitm","server","failed","verify","x509","unknown","authority","coderd","gateway","must","either","load"]
hash: "9d96ed86d0232a5c7b384ba21a7388e9cf2fccaaaf0c889aff5754032982ae8c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"WARN: Cannot read TLS response from mitm'd server tls: failed to verify certificate: x509: certificate signed by unknown authority","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting"},{"kind":"code","literal":"coderd","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup#troubleshooting","anchor":"troubleshooting"}]
---

Addresses TLS verification failures that occur when the Coder access URL uses HTTPS and the proxy cannot trust the certificate served there, typically with self-signed or internal CAs. The fix is to add the signing CA to the system trust store of the host running the proxy and restart Coder.
