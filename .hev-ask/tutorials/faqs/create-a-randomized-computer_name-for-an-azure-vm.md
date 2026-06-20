---
id: "tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm"
title: "FAQs"
heading: "Create a randomized computer_name for an Azure VM"
group: "Tutorials"
order: 2618
url: "/docs/tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm"
anchor: "create-a-randomized-computer_name-for-an-azure-vm"
terms: ["create","randomized","computer","name","azure","provides","terraform","pattern","hashes","truncates","combination","workspace","owner","names","produce","unique","value","fits","character","limit","avoids","duplicates","locals","concatenated","string","data","coder","hashed","local","truncated","hash","substr","computername","lead","duplicate","errors","code","produces","difficult","replicate"]
hash: "dfe5cc0ae1e403e170d3de47324a115872c172c501de6ad41b357142acc015e5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"locals {\n  concatenated_string = \"${data.coder_workspace.me.name}+${data.coder_workspace_owner.me.name}\"\n  hashed_string = md5(local.concatenated_string)\n  truncated_hash = substr(local.hashed_string, 0, 16)\n}","chunkId":"tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm"},{"kind":"code","literal":"computer_name","chunkId":"tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm"}]
sources: [{"chunkId":"tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm","url":"/docs/tutorials/faqs#create-a-randomized-computer_name-for-an-azure-vm","anchor":"create-a-randomized-computer_name-for-an-azure-vm"}]
---

Provides a Terraform pattern that hashes and truncates a combination of workspace and owner names to produce a unique value that fits Azure VMs' 15-character computer-name limit and avoids duplicates.
