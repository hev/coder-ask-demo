---
id: "tutorials/best-practices/security-best-practices#workspace-proxies"
title: "Security - best practices"
heading: "Workspace proxies"
group: "Tutorials"
order: 2593
url: "/docs/tutorials/best-practices/security-best-practices#workspace-proxies"
anchor: "workspace-proxies"
terms: ["workspace","proxies","securing","their","user","credentials","scoped","application","access","only","compromised","proxy","could","phish","store","token","securely","environment","variable","kubernetes","secret","rely","server","wireguard","encrypted","traffic","workspaces","coder","wsproxy","create","https","step","authenticate","users","network","takes","care","ensure","processed","grant"]
hash: "8d7654bcacb7ea8b01ac29de73facf0a760432341c7a82585fc7c24d40b38337"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder wsproxy create","chunkId":"tutorials/best-practices/security-best-practices#workspace-proxies"},{"kind":"code","literal":"https://","chunkId":"tutorials/best-practices/security-best-practices#workspace-proxies"},{"kind":"value","literal":"step-1-create-the-proxy","chunkId":"tutorials/best-practices/security-best-practices#workspace-proxies"}]
sources: [{"chunkId":"tutorials/best-practices/security-best-practices#workspace-proxies","url":"/docs/tutorials/best-practices/security-best-practices#workspace-proxies","anchor":"workspace-proxies"}]
---

Securing workspace proxies: their user credentials are scoped to application access only, but a compromised proxy could phish; store the proxy token securely via environment variable or Kubernetes secret, and rely on TLS to the server and Wireguard-encrypted traffic to workspaces.
