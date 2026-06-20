---
id: "install/cloud/azure-vm#run-coder"
title: "Azure VM"
heading: "Run Coder"
group: "Install"
order: 1013
url: "/docs/install/cloud/azure-vm#run-coder"
anchor: "run-coder"
terms: ["coder","covers","starting","system","service","reading","logs","find","access","creating","first","admin","user","login","sudo","systemctl","enable","journalctl","following","command","start","level","information","about","launch","return","series","related","running","embedded","copy","create","either","local","machine","instance","terminal","fill","prompts","sure"]
hash: "7e9d06b02e93b1950f74f2a1dbac9608e7e98a0f07b452f9ad64ad7866956df2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo systemctl enable --now coder","chunkId":"install/cloud/azure-vm#run-coder"},{"kind":"code","literal":"journalctl -u coder.service -b","chunkId":"install/cloud/azure-vm#run-coder"},{"kind":"code","literal":"coder login \u003curl***.try.coder.app\u003e","chunkId":"install/cloud/azure-vm#run-coder"},{"kind":"code","literal":"***.try.coder.app","chunkId":"install/cloud/azure-vm#run-coder"}]
sources: [{"chunkId":"install/cloud/azure-vm#run-coder","url":"/docs/install/cloud/azure-vm#run-coder","anchor":"run-coder"}]
---

Covers starting Coder as a system service, reading its logs to find the access URL, and creating the first admin user with login.
