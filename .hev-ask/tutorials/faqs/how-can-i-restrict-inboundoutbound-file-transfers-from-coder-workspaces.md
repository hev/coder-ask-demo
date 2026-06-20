---
id: "tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"
title: "FAQs"
heading: "How can I restrict inbound/outbound file transfers from Coder workspaces?"
group: "Tutorials"
order: 2621
url: "/docs/tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"
anchor: "how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"
terms: ["restrict","inbound","outbound","file","transfers","coder","workspaces","describes","restricting","enabling","agent","setting","blocks","tools","like","rsync","operates","exec","sftp","level","discourage","casual","exfiltration","does","fully","prevent","manual","endpoint","security","needed","stronger","controls","resource","docker","container","workspace","token","main","block","transfer"]
hash: "4230f5aa27fdf2fc431f7fc09ccac27972e44626d3ba4bc06d5ae0e4ad3e124e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"docker_container\" \"workspace\" {\n  ...\n  env = [\n    \"CODER_AGENT_TOKEN=${coder_agent.main.token}\",\n    \"CODER_AGENT_BLOCK_FILE_TRANSFER=true\",\n    ...\n  ]\n}","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"scp","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"rsync","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"CODER_AGENT_BLOCK_FILE_TRANSFER","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"ftp","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"nc","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"ssh-exec","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"},{"kind":"code","literal":"sftp","chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"}]
sources: [{"chunkId":"tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces","url":"/docs/tutorials/faqs#how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces","anchor":"how-can-i-restrict-inboundoutbound-file-transfers-from-coder-workspaces"}]
---

Describes restricting file transfers out of workspaces by enabling an agent setting that blocks tools like scp, rsync, ftp, and nc; it operates at the ssh-exec/sftp level to discourage casual exfiltration but does not fully prevent manual transfers, so endpoint security may be needed for stronger controls.
