---
id: "ai-coder/ai-gateway/clients/copilot#copilot-cli"
title: "GitHub Copilot"
heading: "Copilot CLI"
group: "Run AI Coding Agents in Coder"
order: 863
url: "/docs/ai-coder/ai-gateway/clients/copilot#copilot-cli"
anchor: "copilot-cli"
terms: ["copilot","covers","configuring","gateway","proxy","setting","https","environment","variable","trusting","node","certificate","warns","spawn","server","processes","other","runtimes","ignore","adding","system","trust","store","ensures","export","coder","token","host","8888","extra","certs","path","aibridge","listener","combined","http","docs","github","installation","instructions"]
hash: "57c5a293c31535e73dbc456849eb7160706be042fe86f7e362033ee64b6a2110"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export HTTPS_PROXY=\"https://coder:${CODER_API_TOKEN}@\u003cproxy-host\u003e:8888\"","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"export NODE_EXTRA_CA_CERTS=\"/path/to/coder-aibridge-proxy-ca.pem\"","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"cat coder-aibridge-proxy-ca.pem listener.crt \u003e combined-ca.pem\nexport NODE_EXTRA_CA_CERTS=\"/path/to/combined-ca.pem\"","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"HTTPS_PROXY","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"\u003cproxy-host\u003e","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"https://","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"http://","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"code","literal":"NODE_EXTRA_CA_CERTS","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"value","literal":"docs.github.com","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"value","literal":"Node.js","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/copilot#copilot-cli","url":"/docs/ai-coder/ai-gateway/clients/copilot#copilot-cli","anchor":"copilot-cli"}]
---

Covers configuring the Copilot CLI to use AI Gateway Proxy by setting the HTTPS proxy environment variable and trusting the CA via the Node.js certificate variable. It warns that Copilot CLI may spawn MCP server processes in other runtimes that ignore that variable, so adding the certificate to the system trust store ensures all processes trust it.
