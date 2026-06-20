---
id: "admin/provisioners#example-running-an-external-provisioner-via-docker"
title: "External Provisioners"
heading: "Example: Running an external provisioner via Docker"
group: "Administration"
order: 320
url: "/docs/admin/provisioners#example-running-an-external-provisioner-via-docker"
anchor: "example-running-an-external-provisioner-via-docker"
terms: ["example","running","external","provisioner","docker","shows","passing","deployment","session","token","coder","container","entrypoint","https","ghcr","latest","start","coderurl","codersessiontoken","yourtoken"]
hash: "280283b5b1df862eab6d24df2346d8d68da7f4413df1bfbd89db7598b8cec523"
mode: "agent-primary"
facts: [{"kind":"code","literal":"docker run --rm -it \\\n  -e CODER_URL=https://coder.example.com/ \\\n  -e CODER_SESSION_TOKEN=your_token \\\n  --entrypoint /opt/coder \\\n  ghcr.io/coder/coder:latest \\\n  provisioner start","chunkId":"admin/provisioners#example-running-an-external-provisioner-via-docker"}]
sources: [{"chunkId":"admin/provisioners#example-running-an-external-provisioner-via-docker","url":"/docs/admin/provisioners#example-running-an-external-provisioner-via-docker","anchor":"example-running-an-external-provisioner-via-docker"}]
---

Shows running an external provisioner via Docker, passing the deployment URL and session token to the Coder container with the provisioner entrypoint.
