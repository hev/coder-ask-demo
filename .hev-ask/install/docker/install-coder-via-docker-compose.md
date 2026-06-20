---
id: "install/docker#install-coder-via-docker-compose"
title: "Docker"
heading: "Install Coder via docker compose"
group: "Install"
order: 1020
url: "/docs/install/docker#install-coder-via-docker-compose"
anchor: "install-coder-via-docker-compose"
terms: ["install","coder","docker","compose","walks","through","bundles","postgresql","container","download","file","align","group","start","stack","create","first","template","workspace","getent","yaml","github","docs","publishes","example","includes","volume","make","sure","installed","update","groupadd","running","below","command","visit","configured","follow","screen","instructions"]
hash: "753bc8fa1adbd8677074f2eb129a3f7e0acb722432ba78610cf00327216de374"
mode: "agent-primary"
facts: [{"kind":"code","literal":"getent group docker | cut -d: -f3","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"docker compose","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"docker-compose.yaml","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"group_add:","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"gid","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"docker","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"code","literal":"docker compose up","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"value","literal":"github.com","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"value","literal":"compose.yaml","chunkId":"install/docker#install-coder-via-docker-compose"},{"kind":"value","literal":"docs.docker.com","chunkId":"install/docker#install-coder-via-docker-compose"}]
sources: [{"chunkId":"install/docker#install-coder-via-docker-compose","url":"/docs/install/docker#install-coder-via-docker-compose","anchor":"install-coder-via-docker-compose"}]
---

Walks through the Docker Compose install, which bundles a PostgreSQL container: download the compose file, align the docker group ID, start the stack, then create the first template and workspace through the web UI.
