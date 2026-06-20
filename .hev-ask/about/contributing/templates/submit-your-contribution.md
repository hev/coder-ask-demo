---
id: "about/contributing/templates#submit-your-contribution"
title: "Templates"
heading: "Submit your contribution"
group: "About"
order: 77
url: "/docs/about/contributing/templates#submit-your-contribution"
anchor: "submit-your-contribution"
terms: ["submit","contribution","outlines","submitting","template","creating","feature","branch","testing","against","coder","formatting","committing","clear","messages","opening","descriptive","pull","request","instructions","checkout","feat","python","test","templates","push","create","workspace","format","code","commit","development","fastapi","setup","thoroughly","open","title","explain","provides","include"]
hash: "5d36ca5c9d3b28ae16ff02d35da4e0c59b146b7d20c8cb35abee48b4eb949412"
mode: "agent-primary"
facts: [{"kind":"code","literal":"git checkout -b feat/add-python-template","chunkId":"about/contributing/templates#submit-your-contribution"},{"kind":"code","literal":"# Test with Coder\n   coder templates push test-python-template -d .\n   coder create test-workspace --template test-python-template\n\n   # Format code\n   bun fmt","chunkId":"about/contributing/templates#submit-your-contribution"},{"kind":"code","literal":"git add .\n   git commit -m \"Add Python development template with FastAPI setup\"","chunkId":"about/contributing/templates#submit-your-contribution"}]
sources: [{"chunkId":"about/contributing/templates#submit-your-contribution","url":"/docs/about/contributing/templates#submit-your-contribution","anchor":"submit-your-contribution"}]
---

Outlines submitting a template contribution: creating a feature branch, testing it against Coder and formatting, committing with clear messages, and opening a descriptive pull request with testing instructions.
