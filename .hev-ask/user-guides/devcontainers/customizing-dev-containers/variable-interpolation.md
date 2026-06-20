---
id: "user-guides/devcontainers/customizing-dev-containers#variable-interpolation"
title: "Customizing dev containers"
heading: "Variable interpolation"
group: "User Guides"
order: 2741
url: "/docs/user-guides/devcontainers/customizing-dev-containers#variable-interpolation"
anchor: "variable-interpolation"
terms: ["variable","interpolation","explains","urls","other","string","values","support","including","environment","variables","default","coder","provided","describing","workspace","agent","standard","container","path","customizations","apps","slug","http","localenv","host","port","8080","name","owner","parent","containerworkspacefolder","localworkspacefolder","dynamic","configuration","varname","reference","optional","provides","these"]
hash: "6a29429ebfa1c038dff9c701a3e9a28aa2a9bb3365abe8569af7b3af07418dc3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"customizations\": {\n    \"coder\": {\n      \"apps\": [\n        {\n          \"slug\": \"my-app\",\n          \"url\": \"http://${localEnv:HOST:127.0.0.1}:${localEnv:PORT:8080}\"\n        }\n      ]\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"${localEnv:VAR_NAME}","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CODER_WORKSPACE_NAME","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CODER_WORKSPACE_OWNER_NAME","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CODER_WORKSPACE_AGENT_NAME","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CODER_WORKSPACE_PARENT_AGENT_NAME","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CODER_URL","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"CONTAINER_ID","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"${containerWorkspaceFolder}","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"},{"kind":"code","literal":"${localWorkspaceFolder}","chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#variable-interpolation","url":"/docs/user-guides/devcontainers/customizing-dev-containers#variable-interpolation","anchor":"variable-interpolation"}]
---

Explains that app URLs and other string values support variable interpolation, including environment variables with default values, a set of Coder-provided variables describing the workspace and agent, and standard dev container path variables.
