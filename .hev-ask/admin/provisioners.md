---
id: "admin/provisioners"
title: "External Provisioners"
heading: null
group: "Administration"
order: 316
url: "/docs/admin/provisioners"
anchor: null
terms: ["introduces","external","provisioners","provisioner","daemon","outside","coder","server","execute","terraform","builds","benefits","include","secure","isolated","build","environments","keeping","cloud","apis","secrets","away","reducing","load","runs","concurrent","started","command","managed","dashboard","start","daemons","github","learn","default","built","during","workspace","template","however"]
hash: "fed0a85cadf5f811d9c317962fa3443f24a8f041f92ab2fe70eb9f51d25f260a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform","chunkId":"admin/provisioners"},{"kind":"code","literal":"coder provisioner start","chunkId":"admin/provisioners"},{"kind":"flag","literal":"--provisioner-daemons","chunkId":"admin/provisioners"},{"kind":"value","literal":"github.com","chunkId":"admin/provisioners"}]
sources: [{"chunkId":"admin/provisioners","url":"/docs/admin/provisioners","anchor":null}]
---

Introduces external provisioners, which run the provisioner daemon outside the Coder server to execute Terraform builds. Benefits include secure isolated build environments, keeping cloud APIs and secrets away from the server, and reducing server load. Each provisioner runs one concurrent build, they are started with a CLI command, and they can be managed via dashboard, CLI, or API.
