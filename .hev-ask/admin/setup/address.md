---
id: "admin/setup#address"
title: "Setup"
heading: "Address"
group: "Administration"
order: 368
url: "/docs/admin/setup#address"
anchor: "address"
terms: ["address","covers","changing","ports","coder","server","listens","including","listening","standard","http","https","redirecting","listen","port","export","enable","true","redirect","access","start","change"]
hash: "7a60e83e56aca92332851a9952d4e8aba0a032fb0611474b4f403fed2e36fd2e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Listen on port 80\nexport CODER_HTTP_ADDRESS=0.0.0.0:80\n\n# Enable TLS and listen on port 443)\nexport CODER_TLS_ENABLE=true\nexport CODER_TLS_ADDRESS=0.0.0.0:443\n\n# Redirect from HTTP to HTTPS\nexport CODER_REDIRECT_TO_ACCESS_URL=true\n\n# Start the Coder server\ncoder server","chunkId":"admin/setup#address"}]
sources: [{"chunkId":"admin/setup#address","url":"/docs/admin/setup#address","anchor":"address"}]
---

Covers changing which ports the Coder server listens on, including listening on standard HTTP and HTTPS ports and redirecting HTTP to HTTPS.
