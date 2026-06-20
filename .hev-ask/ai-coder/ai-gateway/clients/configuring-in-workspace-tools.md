---
id: "ai-coder/ai-gateway/clients#configuring-in-workspace-tools"
title: "Client Configuration"
heading: "Configuring In-Workspace Tools"
group: "Run AI Coding Agents in Coder"
order: 844
url: "/docs/ai-coder/ai-gateway/clients#configuring-in-workspace-tools"
anchor: "configuring-in-workspace-tools"
terms: ["configuring","workspace","tools","explains","template","administrators","preconfigure","gateway","injecting","user","session","token","base","environment","giving","seamless","experience","example","shows","coding","agent","automatically","routing","requests","through","variables","data","coder","owner","resource","arch","amd64","linux","local","repo","anthropic","access","aibridge","auth","other"]
hash: "b6a63b2c199545035dc1e4550500bf742e728bacafb3cb2811994dc433c36988"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace_owner\" \"me\" {}\n\ndata \"coder_workspace\" \"me\" {}\n\nresource \"coder_agent\" \"dev\" {\n    arch = \"amd64\"\n    os   = \"linux\"\n    dir  = local.repo_dir\n    env = {\n        ANTHROPIC_BASE_URL : \"${data.coder_workspace.me.access_url}/api/v2/aibridge/anthropic\",\n        ANTHROPIC_AUTH_TOKEN : data.coder_workspace_owner.me.session_token\n    }\n    ... # other agent configuration\n}","chunkId":"ai-coder/ai-gateway/clients#configuring-in-workspace-tools"},{"kind":"code","literal":"data.coder_workspace_owner.me.session_token","chunkId":"ai-coder/ai-gateway/clients#configuring-in-workspace-tools"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients#configuring-in-workspace-tools","url":"/docs/ai-coder/ai-gateway/clients#configuring-in-workspace-tools","anchor":"configuring-in-workspace-tools"}]
---

Explains how template administrators can preconfigure in-workspace tools to use AI Gateway by injecting the user's session token and the gateway base URL into the workspace environment, giving a seamless experience. The example shows a coding agent automatically routing all requests through the gateway via environment variables.
