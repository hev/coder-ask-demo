---
id: "ai-coder/ai-gateway/clients#external-and-desktop-clients"
title: "Client Configuration"
heading: "External and Desktop Clients"
group: "Run AI Coding Agents in Coder"
order: 845
url: "/docs/ai-coder/ai-gateway/clients#external-and-desktop-clients"
anchor: "external-and-desktop-clients"
terms: ["external","desktop","clients","covers","configuring","tools","running","outside","coder","workspace","such","local","extensions","apps","same","base","token","approach","network","access","gateway","endpoint","notes","proxy","based","must","reach","trust","points","creating","long","lived","tokens","service","accounts","headless","export","anthropic","https","example"]
hash: "4efa697d32382be507eab88e4ccd7e49ffe8e32ac0772e88cf8d5efd4b33a82c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export ANTHROPIC_BASE_URL=\"https://coder.example.com/api/v2/aibridge/anthropic\"\nexport ANTHROPIC_AUTH_TOKEN=\"\u003cyour-coder-api-token\u003e\"","chunkId":"ai-coder/ai-gateway/clients#external-and-desktop-clients"},{"kind":"code","literal":"export HTTPS_PROXY=\"https://coder:\u003cyour-coder-api-token\u003e@\u003cproxy-host\u003e:8888\"\nexport SSL_CERT_FILE=\"/path/to/coder-aibridge-proxy-ca.pem\"","chunkId":"ai-coder/ai-gateway/clients#external-and-desktop-clients"},{"kind":"code","literal":"coder.example.com","chunkId":"ai-coder/ai-gateway/clients#external-and-desktop-clients"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients#external-and-desktop-clients","url":"/docs/ai-coder/ai-gateway/clients#external-and-desktop-clients","anchor":"external-and-desktop-clients"}]
---

Covers configuring tools running outside a Coder workspace, such as local IDE extensions or desktop apps, using the same base-URL and Coder-token approach with network access to the gateway endpoint. It notes proxy-based clients must reach the proxy and trust its CA, and points to creating long-lived tokens or service accounts for headless use.
