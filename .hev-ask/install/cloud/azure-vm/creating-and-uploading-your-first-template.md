---
id: "install/cloud/azure-vm#creating-and-uploading-your-first-template"
title: "Azure VM"
heading: "Creating and Uploading Your First Template"
group: "Install"
order: 1010
url: "/docs/install/cloud/azure-vm#creating-and-uploading-your-first-template"
anchor: "creating-and-uploading-your-first-template"
terms: ["creating","uploading","first","template","walks","through","initializing","develop","linux","azure","configuring","granting","coder","system","user","access","credentials","pushing","users","create","workspaces","sudo","home","chown","templates","push","init","enter","login","githubusercontent","azure9","azure10","learn","microsoft","given","list","possible","tutorial","show","instance"]
hash: "7bbe7884da0ecbdc2cd9589699d8ddf15bcb860a309e373cdb085af311b07f92"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo cp -r ~/.azure /home/coder/.azure\nsudo chown -R coder:coder /home/coder/.azure/","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"coder templates push","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"coder template init","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"enter","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"Develop in Linux on Azure","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"az login","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"coder","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"code","literal":"./azure-linux","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"value","literal":"v2.34.3","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"value","literal":"azure9.png","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"value","literal":"azure10.png","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"},{"kind":"value","literal":"learn.microsoft.com","chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template"}]
sources: [{"chunkId":"install/cloud/azure-vm#creating-and-uploading-your-first-template","url":"/docs/install/cloud/azure-vm#creating-and-uploading-your-first-template","anchor":"creating-and-uploading-your-first-template"}]
---

Walks through initializing the Develop in Linux on Azure template, configuring the Azure CLI, granting the coder system user access to Azure credentials, and pushing the template so users can create Azure Linux workspaces.
