---
id: "user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available"
title: "Troubleshooting dev containers"
heading: "Docker not available"
group: "User Guides"
order: 2745
url: "/docs/user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available"
anchor: "docker-not-available"
terms: ["docker","available","explains","containers","require","running","daemon","mounted","socket","check","accessible","permission","errors","mean","user","needs","added","group","sudo","service","status","start","sock","test","access","either","host","template","determines","approach","verify","exists","need"]
hash: "51efb7ee79312af345d69abec5d16cd815166d7a7753fc614bd26f280dd57b2a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo service docker status\nsudo service docker start  # if not running","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available"},{"kind":"code","literal":"ls -la /var/run/docker.sock\ndocker ps  # test access","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available"},{"kind":"code","literal":"docker","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available"}]
sources: [{"chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available","url":"/docs/user-guides/devcontainers/troubleshooting-dev-containers#docker-not-available","anchor":"docker-not-available"}]
---

Explains that dev containers require Docker via a running daemon or a mounted socket, and how to check that the daemon is running or the socket is accessible. Permission errors may mean your user needs to be added to the docker group.
