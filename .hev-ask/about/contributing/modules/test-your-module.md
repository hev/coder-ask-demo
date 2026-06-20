---
id: "about/contributing/modules#test-your-module"
title: "Modules"
heading: "Test your module"
group: "About"
order: 66
url: "/docs/about/contributing/modules#test-your-module"
anchor: "test-your-module"
terms: ["test","module","explains","tests","formatting","notes","require","docker","host","network","support","typically","linux","alternative","runtimes","suggested","macos","users","specific","clone","modules","format","code","github","orbstack","ensure","works","correctly","important","requires","colima","instead","desktop"]
hash: "9c82ca78c3616f565949b8b1264a910cac0bac468638d7f1e1829e9d362b11d1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Test your specific module\nbun test -t 'git-clone'\n\n# Test all modules\nbun test\n\n# Format code\nbun fmt","chunkId":"about/contributing/modules#test-your-module"},{"kind":"code","literal":"--network=host","chunkId":"about/contributing/modules#test-your-module"},{"kind":"value","literal":"github.com","chunkId":"about/contributing/modules#test-your-module"},{"kind":"value","literal":"orbstack.dev","chunkId":"about/contributing/modules#test-your-module"}]
sources: [{"chunkId":"about/contributing/modules#test-your-module","url":"/docs/about/contributing/modules#test-your-module","anchor":"test-your-module"}]
---

Explains how to run module tests and formatting, and notes that tests require Docker with host-network support (typically Linux), with alternative Docker runtimes suggested for macOS users.
