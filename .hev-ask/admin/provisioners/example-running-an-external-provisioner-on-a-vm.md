---
id: "admin/provisioners#example-running-an-external-provisioner-on-a-vm"
title: "External Provisioners"
heading: "Example: Running an external provisioner on a VM"
group: "Administration"
order: 319
url: "/docs/admin/provisioners#example-running-an-external-provisioner-on-a-vm"
anchor: "example-running-an-external-provisioner-on-a-vm"
terms: ["example","running","external","provisioner","shows","installing","coder","starting","curl","https","install","export","session","token","start"]
hash: "e822ae928715d7080238270f9a155edc6464119fd839a6d8ca4fd2acec2d2093"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -L https://coder.com/install.sh | sh\nexport CODER_URL=https://coder.example.com\nexport CODER_SESSION_TOKEN=your_token\ncoder provisioner start","chunkId":"admin/provisioners#example-running-an-external-provisioner-on-a-vm"}]
sources: [{"chunkId":"admin/provisioners#example-running-an-external-provisioner-on-a-vm","url":"/docs/admin/provisioners#example-running-an-external-provisioner-on-a-vm","anchor":"example-running-an-external-provisioner-on-a-vm"}]
---

Shows running an external provisioner on a VM by installing Coder and starting the provisioner.
