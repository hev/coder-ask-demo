---
id: "admin/provisioners#global-psk-not-recommended"
title: "External Provisioners"
heading: "Global PSK (Not Recommended)"
group: "Administration"
order: 322
url: "/docs/admin/provisioners#global-psk-not-recommended"
anchor: "global-psk-not-recommended"
terms: ["global","recommended","explains","shared","authentication","method","while","recommending","against","since","deployment","wide","authenticates","provisioner","hard","rotate","isolate","shows","setting","server","starting","coder","start","daemon","recommend","keys","make","difficult","provisioners","authenticate","next"]
hash: "6e56c24b5ce513f74d79d7feebc4e8f21342d86a822f446ee077d9cefd40877a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder provisioner start --psk \u003cyour-psk\u003e","chunkId":"admin/provisioners#global-psk-not-recommended"},{"kind":"flag","literal":"--provisioner-daemon-psk","chunkId":"admin/provisioners#global-psk-not-recommended"}]
sources: [{"chunkId":"admin/provisioners#global-psk-not-recommended","url":"/docs/admin/provisioners#global-psk-not-recommended","anchor":"global-psk-not-recommended"}]
---

Explains the global pre-shared key authentication method while recommending against it, since a deployment-wide key authenticates any provisioner and is hard to rotate or isolate. Shows setting the key on the server and starting the provisioner with it.
