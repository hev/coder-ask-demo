---
id: "admin/templates/startup-coordination/example#template-migration-example"
title: "Examples"
heading: "Template Migration Example"
group: "Administration"
order: 562
url: "/docs/admin/templates/startup-coordination/example#template-migration-example"
anchor: "template-migration-example"
terms: ["template","migration","example","walks","through","migrating","single","monolithic","setup","script","races","between","cloning","installing","dependencies","multiple","independent","coordinated","scripts","splitting","installs","declaring","clone","module","post","hook","signal","completion","adding","exit","traps","mark","units","complete","improving","both","startup","time","reliability","requirements"]
hash: "a67e40d2a0e17fe45ad67c47a868d184a87bf30a67ec0ffba9eaa8e90fc30edc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"git-clone","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"requirements.txt","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"pip install","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"apt","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"git clone","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"pip","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"coder exp sync start $SCRIPT_NAME","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"coder exp sync wait","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"post_clone_script","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"pip-install","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"code","literal":"apt-install","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/startup-coordination/example#template-migration-example"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/startup-coordination/example#template-migration-example"}]
sources: [{"chunkId":"admin/templates/startup-coordination/example#template-migration-example","url":"/docs/admin/templates/startup-coordination/example#template-migration-example","anchor":"template-migration-example"}]
---

Walks through migrating a template from a single monolithic setup script (which races between cloning and installing dependencies) to multiple independent coordinated scripts, splitting apt and pip installs, declaring dependencies, using the git-clone module's post-clone hook to signal completion, and adding exit traps to mark units complete, improving both startup time and reliability.
