---
id: "admin/templates/startup-coordination/usage#requirements"
title: "Usage"
heading: "Requirements"
group: "Administration"
order: 570
url: "/docs/admin/templates/startup-coordination/usage#requirements"
anchor: "requirements"
terms: ["requirements","lists","startup","coordination","minimum","coder","version","sync","command","modifying","scripts","parallel","declare","dependencies","shows","single","dependency","multiple","script","patterns","want","start","complete","bash","unit","name","setup","clone","wait","mark","started","work","here","echo","running","after","completes","signal","completion","important"]
hash: "c94b248e71f696c2f8d749cb0bbb0ddd2e234e4ab74f954f84efdb622f5c079b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"#!/bin/bash\nUNIT_NAME=\"my-setup\"\n\n# Declare dependency on git-clone\ncoder exp sync want \"$UNIT_NAME\" \"git-clone\"\n\n# Wait for dependencies and mark as started\ncoder exp sync start \"$UNIT_NAME\"\n\n# Do your work here\necho \"Running after git-clone completes\"\n\n# Signal completion\ncoder exp sync complete \"$UNIT_NAME\"","chunkId":"admin/templates/startup-coordination/usage#requirements"},{"kind":"code","literal":"coder exp sync","chunkId":"admin/templates/startup-coordination/usage#requirements"},{"kind":"code","literal":"git-clone","chunkId":"admin/templates/startup-coordination/usage#requirements"},{"kind":"value","literal":"v2.30","chunkId":"admin/templates/startup-coordination/usage#requirements"}]
sources: [{"chunkId":"admin/templates/startup-coordination/usage#requirements","url":"/docs/admin/templates/startup-coordination/usage#requirements","anchor":"requirements"}]
---

Lists requirements for startup coordination: a minimum Coder version for the sync command, and modifying startup scripts to run in parallel and declare dependencies; shows single-dependency and multiple-dependency script patterns using want, start, and complete.
