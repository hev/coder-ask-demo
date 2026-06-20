---
id: "tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"
title: "FAQs"
heading: "I updated a template, and an existing workspace based on that template fails to start"
group: "Tutorials"
order: 2630
url: "/docs/tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"
anchor: "i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"
terms: ["updated","template","existing","workspace","based","fails","start","notes","removing","input","variables","leave","workspaces","terraform","state","sync","unable","running","update","command","always","prompt","flag","collects","inputs","recover","coder","name","github","code","visualstudio","docker","marketplace","updating","aware","potential","issues","example","prompts","users"]
hash: "e475dfdf1e7e57d9e7c70eb7444472ebe5ed661826956734b23056b4a16fbcda"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder update --always-prompt \u003cworkspace name\u003e","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"},{"kind":"code","literal":"coder update","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"},{"kind":"value","literal":"github.com","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"},{"kind":"value","literal":"code.visualstudio.com","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"},{"kind":"value","literal":"hub.docker.com","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"},{"kind":"value","literal":"marketplace.visualstudio.com","chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"}]
sources: [{"chunkId":"tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start","url":"/docs/tutorials/faqs#i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start","anchor":"i-updated-a-template-and-an-existing-workspace-based-on-that-template-fails-to-start"}]
---

Notes that removing input variables from a template can leave existing workspaces' Terraform state out of sync and unable to start, and that re-running the update command with an always-prompt flag re-collects the inputs and can recover the workspace.
