---
id: "user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"
title: "Customizing dev containers"
heading: "Feature options as environment variables"
group: "User Guides"
order: 2738
url: "/docs/user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"
anchor: "feature-options-as-environment-variables"
terms: ["feature","options","environment","variables","explains","container","uses","features","coder","exposes","reference","elsewhere","such","custom","urls","ghcr","devcontainer","code","server","port","9090","customizations","apps","slug","displayname","http","localhost","localenv","option","8080","icon","name","format","example","configuration","creates","featurecodeserveroptionport"]
hash: "8eb002d4769847987d0f99ea8fb6aaa6f039f07d98c10ffa1f6b181d6be6066b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"features\": {\n    \"ghcr.io/coder/devcontainer-features/code-server:1\": {\n      \"port\": 9090\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"},{"kind":"code","literal":"{\n  \"features\": {\n    \"ghcr.io/coder/devcontainer-features/code-server:1\": {\n      \"port\": 9090\n    }\n  },\n  \"customizations\": {\n    \"coder\": {\n      \"apps\": [\n        {\n          \"slug\": \"code-server\",\n          \"displayName\": \"Code Server\",\n          \"url\": \"http://localhost:${localEnv:FEATURE_CODE_SERVER_OPTION_PORT:8080}\",\n          \"icon\": \"/icon/code.svg\"\n        }\n      ]\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"},{"kind":"code","literal":"FEATURE_\u003cFEATURE_NAME\u003e_OPTION_\u003cOPTION_NAME\u003e","chunkId":"user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"},{"kind":"code","literal":"FEATURE_CODE_SERVER_OPTION_PORT=9090","chunkId":"user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables","url":"/docs/user-guides/devcontainers/customizing-dev-containers#feature-options-as-environment-variables","anchor":"feature-options-as-environment-variables"}]
---

Explains that when a dev container uses features, Coder exposes each feature's options as environment variables that you can reference elsewhere, such as in custom app URLs.
