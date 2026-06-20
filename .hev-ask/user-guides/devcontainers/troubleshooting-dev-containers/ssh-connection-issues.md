---
id: "user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"
title: "Troubleshooting dev containers"
heading: "SSH connection issues"
group: "User Guides"
order: 2749
url: "/docs/user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"
anchor: "ssh-connection-issues"
terms: ["connection","issues","troubleshooting","steps","failed","connections","container","including","verifying","agent","name","confirming","running","checking","workspace","logs","errors","docker","grep","coder","show","fails","verify","check","related"]
hash: "0c7ac9fd15998cb31d54f4268641052d2b51daf4d223fdde523a9bc0ff7b91d8"
mode: "agent-primary"
facts: [{"kind":"code","literal":"docker ps","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"},{"kind":"code","literal":"grep -i container /tmp/coder-agent.log","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"},{"kind":"code","literal":"coder ssh \u003cworkspace\u003e.\u003cagent\u003e","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"},{"kind":"code","literal":"coder show \u003cworkspace\u003e","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues"}]
sources: [{"chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues","url":"/docs/user-guides/devcontainers/troubleshooting-dev-containers#ssh-connection-issues","anchor":"ssh-connection-issues"}]
---

Troubleshooting steps for failed SSH connections to a dev container, including verifying the agent name, confirming the container is running, and checking the workspace agent logs for container errors.
