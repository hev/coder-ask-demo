---
id: "tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"
title: "FAQs"
heading: "I want to run Docker for my workspaces but not install Docker Desktop"
group: "Tutorials"
order: 2632
url: "/docs/tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"
anchor: "i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"
terms: ["want","docker","workspaces","install","desktop","suggests","colima","alternative","macos","trying","coder","start","optionally","specific","memory","disk","architecture","feed","reported","socket","path","community","template","variable","brew","arch","github","example","meant","users","device","compute","options","starting","macbook","x8664","show","prompts","admin","enter"]
hash: "c90c445582d43fc70acf704f4f5d36a4c78d3e52330125fd1d575f0565ea4562"
mode: "agent-primary"
facts: [{"kind":"code","literal":"brew install colima\nbrew install docker","chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"},{"kind":"code","literal":"colima start","chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"},{"kind":"code","literal":"colima start --cpu 4 --memory 8","chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"},{"kind":"code","literal":"colima start --arch x86_64  --cpu 4 --memory 8 --disk 10","chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"},{"kind":"value","literal":"github.com","chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"}]
sources: [{"chunkId":"tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop","url":"/docs/tutorials/faqs#i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop","anchor":"i-want-to-run-docker-for-my-workspaces-but-not-install-docker-desktop"}]
---

Suggests Colima as a Docker Desktop alternative on macOS for trying Coder: install Colima and the Docker CLI, start Colima (optionally with specific CPU, memory, disk, or architecture), and feed the reported Docker socket path into a community template as a variable.
