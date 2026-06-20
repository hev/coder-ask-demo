---
id: "user-guides/devcontainers/working-with-dev-containers#port-forwarding"
title: "Working with dev containers"
heading: "Port forwarding"
group: "User Guides"
order: 2754
url: "/docs/user-guides/devcontainers/working-with-dev-containers#port-forwarding"
anchor: "port-forwarding"
terms: ["port","forwarding","explains","because","containers","agents","forward","their","ports","standard","coder","also","auto","detects","opened","covers","exposing","container","through","parent","workspace","agent","needed","8080","project","appport","4000","3000","devcontainer","json","since","directly","example","name","forwards","local","machine","automatically","inside","need"]
hash: "d31a30990e4752fccd0f6d939389b41c45153d37d49bd5766e85786f36e16859"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder port-forward \u003cworkspace\u003e.\u003cagent\u003e --tcp 8080","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"code","literal":"coder port-forward my-workspace.my-project --tcp 8080","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"code","literal":"{\n  \"appPort\": [\"8080:8080\", \"4000:3000\"]\n}","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"code","literal":"my-project","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"code","literal":"appPort","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"code","literal":"devcontainer.json","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"},{"kind":"value","literal":"containers.dev","chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding"}]
sources: [{"chunkId":"user-guides/devcontainers/working-with-dev-containers#port-forwarding","url":"/docs/user-guides/devcontainers/working-with-dev-containers#port-forwarding","anchor":"port-forwarding"}]
---

Explains that because dev containers run as sub-agents you can forward their ports with standard Coder port forwarding, and that Coder also auto-detects opened ports. Also covers exposing container ports through the parent workspace agent when needed.
