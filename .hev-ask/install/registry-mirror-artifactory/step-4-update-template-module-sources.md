---
id: "install/registry-mirror-artifactory#step-4-update-template-module-sources"
title: "Mirror Coder Registry with Artifactory"
heading: "Step 4: Update Template Module Sources"
group: "Tutorials"
order: 1062
url: "/docs/install/registry-mirror-artifactory#step-4-update-template-module-sources"
anchor: "step-4-update-template-module-sources"
terms: ["step","update","template","module","sources","shows","updating","coder","point","artifactory","mirror","instead","public","registry","before","direct","code","server","source","version","agent","main","after","through","https","host","templates","agentid","coderagent"]
hash: "04dfebcd954e7b4464bdc1db36f821459f0242f3beb00225383fc8b10b5a69f9"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Before: Direct from Coder registry\nmodule \"code-server\" {\n  source   = \"registry.coder.com/coder/code-server/coder\"\n  version  = \"1.4.2\"\n  agent_id = coder_agent.main.id\n}\n\n# After: Through Artifactory mirror\nmodule \"code-server\" {\n  source   = \"https://\u003cyour-artifactory-host\u003e/coder/code-server/coder\"\n  version  = \"1.4.2\"\n  agent_id = coder_agent.main.id\n}","chunkId":"install/registry-mirror-artifactory#step-4-update-template-module-sources"}]
sources: [{"chunkId":"install/registry-mirror-artifactory#step-4-update-template-module-sources","url":"/docs/install/registry-mirror-artifactory#step-4-update-template-module-sources","anchor":"step-4-update-template-module-sources"}]
---

Shows updating Coder template module sources to point at the Artifactory mirror instead of the public registry.
