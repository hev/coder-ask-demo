---
id: "install/docker#install-coder-via-docker-run"
title: "Docker"
heading: "Install Coder via docker run"
group: "Install"
order: 1021
url: "/docs/install/docker#install-coder-via-docker-run"
anchor: "install-coder-via-docker-run"
terms: ["install","coder","docker","covers","paths","quick","built","database","proof","concept","recommended","production","setup","external","postgresql","explicit","access","export","data","home","config","coderv2","group","getent","mkdir","sock","ghcr","latest","https","example","connection","username","password","deployments","complete","instance","following","command","coderdata","dockergroup"]
hash: "3e40b6c459ee9a81f61b01e169ef870ad7ee269412632f5917625fe53556dcb2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"export CODER_DATA=$HOME/.config/coderv2-docker\nexport DOCKER_GROUP=$(getent group docker | cut -d: -f3)\nmkdir -p $CODER_DATA\ndocker run --rm -it \\\n  -v $CODER_DATA:/home/coder/.config \\\n  -v /var/run/docker.sock:/var/run/docker.sock \\\n  --group-add $DOCKER_GROUP \\\n  ghcr.io/coder/coder:latest","chunkId":"install/docker#install-coder-via-docker-run"},{"kind":"code","literal":"export DOCKER_GROUP=$(getent group docker | cut -d: -f3)\ndocker run --rm -it \\\n  -e CODER_ACCESS_URL=\"https://coder.example.com\" \\\n  -e CODER_PG_CONNECTION_URL=\"postgresql://username:password@database/coder\" \\\n  -v /var/run/docker.sock:/var/run/docker.sock \\\n  --group-add $DOCKER_GROUP \\\n  ghcr.io/coder/coder:latest","chunkId":"install/docker#install-coder-via-docker-run"},{"kind":"code","literal":"docker run","chunkId":"install/docker#install-coder-via-docker-run"},{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"install/docker#install-coder-via-docker-run"}]
sources: [{"chunkId":"install/docker#install-coder-via-docker-run","url":"/docs/install/docker#install-coder-via-docker-run","anchor":"install-coder-via-docker-run"}]
---

Covers the docker run install with two paths: a quick built-in database for proof of concept, and a recommended production setup using an external PostgreSQL database with an explicit access URL.
