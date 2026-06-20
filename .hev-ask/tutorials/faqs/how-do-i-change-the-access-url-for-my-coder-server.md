---
id: "tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"
title: "FAQs"
heading: "How do I change the access URL for my Coder server?"
group: "Tutorials"
order: 2624
url: "/docs/tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"
anchor: "how-do-i-change-the-access-url-for-my-coder-server"
terms: ["change","access","coder","server","describes","changing","flag","yaml","option","environment","variable","systemd","installs","editing","file","reloading","daemon","restarting","service","take","effect","yourcompany","accessurl","https","systemctl","reload","restart","want","default","domain","find","yourself","unfamiliar","process","associated","edit","following","variables","coderaccessurl","environmental"]
hash: "e8f30a90f79c5ddf0c3b6b850f31e48fd7cc46a0972b28c4e7d995b90af56548"
mode: "agent-primary"
facts: [{"kind":"code","literal":"yourcompany.coder.com","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"--access-url","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"accessURL","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"/etc/coder.d/coder.env","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"CODER_ACCESS_URL=https://yourcompany.coder.com","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"systemctl daemon-reload","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"code","literal":"systemctl restart coder","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"},{"kind":"value","literal":"i.e","chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server"}]
sources: [{"chunkId":"tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server","url":"/docs/tutorials/faqs#how-do-i-change-the-access-url-for-my-coder-server","anchor":"how-do-i-change-the-access-url-for-my-coder-server"}]
---

Describes changing the Coder access URL via the CLI flag, YAML option, or environment variable, and for systemd installs editing the env file then reloading the daemon and restarting the service for the change to take effect.
