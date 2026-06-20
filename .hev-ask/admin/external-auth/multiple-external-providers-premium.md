---
id: "admin/external-auth#multiple-external-providers-premium"
title: "External Authentication"
heading: "Multiple External Providers (Premium)"
group: "Administration"
order: 95
url: "/docs/admin/external-auth#multiple-external-providers-premium"
anchor: "multiple-external-providers-premium"
terms: ["multiple","external","providers","premium","shows","configure","authentication","once","indexed","environment","variables","example","pairing","public","github","self","managed","enterprise","notes","config","setting","needed","support","path","based","regex","matching","global","credential","usehttppath","true","registry","terraform","below","configuration","important","paths","like","following","line"]
hash: "3f798f8f1963b9181c80f340b0dc983fd5d9e9f1b49ac7356d23bf700ac27624"
mode: "agent-primary"
facts: [{"kind":"code","literal":"\u003e git config --global credential.useHttpPath true\n\u003e","chunkId":"admin/external-auth#multiple-external-providers-premium"},{"kind":"code","literal":"github\\.com/org","chunkId":"admin/external-auth#multiple-external-providers-premium"},{"kind":"code","literal":"git config","chunkId":"admin/external-auth#multiple-external-providers-premium"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/external-auth#multiple-external-providers-premium"}]
sources: [{"chunkId":"admin/external-auth#multiple-external-providers-premium","url":"/docs/admin/external-auth#multiple-external-providers-premium","anchor":"multiple-external-providers-premium"}]
---

Shows how to configure multiple external authentication providers at once using indexed environment variables, with an example pairing public GitHub and a self-managed GitHub Enterprise, and notes a Git config setting needed to support path-based regex matching.
