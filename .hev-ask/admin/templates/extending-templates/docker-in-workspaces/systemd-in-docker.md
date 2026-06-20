---
id: "admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"
title: "Docker in Workspaces"
heading: "Systemd in Docker"
group: "Administration"
order: 423
url: "/docs/admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"
anchor: "systemd-in-docker"
terms: ["systemd","docker","shows","sysbox","give","workspaces","full","capabilities","kubernetes","template","running","container","root","starting","agent","once","github","install","additionally","after","installing","modify","runc","runtimeclass","requires","terraform","provider","version","greater","requiredproviders","coder","source","hashicorp","variable","workspacesnamespace","default","namespace","data","coderworkspace","resource"]
hash: "504f794d04fba3c334fbe379246161f413a9521ae87f7da799cf6b47b7299fd2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"systemd","chunkId":"admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"},{"kind":"value","literal":"install-k8s.md","chunkId":"admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"},{"kind":"value","literal":"2.16.0","chunkId":"admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker"}]
sources: [{"chunkId":"admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker","url":"/docs/admin/templates/extending-templates/docker-in-workspaces#systemd-in-docker","anchor":"systemd-in-docker"}]
---

Shows how to use Sysbox to give workspaces full systemd capabilities in a Kubernetes template, running the container as root and starting the agent once systemd is up.
