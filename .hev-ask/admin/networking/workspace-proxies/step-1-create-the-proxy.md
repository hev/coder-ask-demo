---
id: "admin/networking/workspace-proxies#step-1-create-the-proxy"
title: "Workspace Proxies"
heading: "Step 1: Create the proxy"
group: "Administration"
order: 314
url: "/docs/admin/networking/workspace-proxies#step-1-create-the-proxy"
anchor: "step-1-create-the-proxy"
terms: ["step","create","proxy","describes","first","deployment","creating","workspace","returns","time","authentication","token","save","newly","created","undeployed","shows","unregistered","status","coder","wsproxy","name","newyork","display","east","icon","emojis","2194","successfully","shown","again","2fb6500b","bb47","4783","a0db","dedde895b865","05271b4ef9432bac14c02b3c56b5a2d7f05453718a1f85ba7e772c0a096c7175","make","sure","returned"]
hash: "84eb6c3c491f2c85dfe2abdd4b0880815438cc38aa0c453d04e62d0c62aadbfa"
mode: "agent-primary"
facts: [{"kind":"code","literal":"$ coder wsproxy create --name=newyork --display-name=\"USA East\" --icon=\"/emojis/2194.png\"\nWorkspace Proxy \"newyork\" created successfully. Save this token, it will not be shown again.\nToken: 2fb6500b-bb47-4783-a0db-dedde895b865:05271b4ef9432bac14c02b3c56b5a2d7f05453718a1f85ba7e772c0a096c7175","chunkId":"admin/networking/workspace-proxies#step-1-create-the-proxy"},{"kind":"code","literal":"$ coder wsproxy ls\nNAME         URL                    STATUS STATUS\nnewyork                             unregistered","chunkId":"admin/networking/workspace-proxies#step-1-create-the-proxy"}]
sources: [{"chunkId":"admin/networking/workspace-proxies#step-1-create-the-proxy","url":"/docs/admin/networking/workspace-proxies#step-1-create-the-proxy","anchor":"step-1-create-the-proxy"}]
---

Describes the first deployment step: creating the workspace proxy with the CLI, which returns a one-time authentication token to save. A newly created but undeployed proxy shows an unregistered status.
