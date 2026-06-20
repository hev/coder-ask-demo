---
id: "tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"
title: "FAQs"
heading: "How do I hide some of the default icons in a workspace like VS Code Desktop, Terminal, SSH, Ports?"
group: "Tutorials"
order: 2626
url: "/docs/tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"
anchor: "how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"
terms: ["hide","some","default","icons","workspace","like","code","desktop","terminal","ports","shows","visibility","built","helper","port","forwarding","others","controlled","display","apps","block","agent","configuration","template","vscode","false","insiders","true","coder","registry","terraform","configurable","change","inside","coderagent","configure","needed","displayapps","vscodeinsiders","sshhelper"]
hash: "82e68f09661bfe41ee63059b4a9d2e7f8ac110b28b1eceadd50e4aaed2094375"
mode: "agent-primary"
facts: [{"kind":"code","literal":"display_apps {\n    vscode = false\n    vscode_insiders = false\n    ssh_helper = false\n    port_forwarding_helper = false\n    web_terminal = true\n  }","chunkId":"tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"},{"kind":"code","literal":"coder_agent","chunkId":"tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"},{"kind":"code","literal":"coder_app","chunkId":"tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"}]
sources: [{"chunkId":"tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports","url":"/docs/tutorials/faqs#how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports","anchor":"how-do-i-hide-some-of-the-default-icons-in-a-workspace-like-vs-code-desktop-terminal-ssh-ports"}]
---

Shows that the visibility of built-in workspace app icons (VS Code Desktop, SSH helper, port forwarding, web terminal, and others) is controlled by a display-apps block in the agent configuration of the template.
