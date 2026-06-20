---
id: "tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"
title: "FAQs"
heading: "I want to allow code-server to be accessible by other users in my deployment"
group: "Tutorials"
order: 2631
url: "/docs/tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"
anchor: "i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"
terms: ["want","allow","code","server","accessible","other","users","deployment","although","sharing","discouraged","explains","required","settings","path","based","including","owner","access","plus","setting","share","option","authenticated","reach","workspace","apps","name","coder","dangerous","value","true","roles","site","resource","registry","terraform","recommend","need","following"]
hash: "841180723967455a61d599fb1236fbd750088447ff833500d43f369b42001945"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# allow authenticated users to access path-based workspace apps\n- name: CODER_DANGEROUS_ALLOW_PATH_APP_SHARING\n  value: \"true\"\n# allow Coder owner roles to access path-based workspace apps\n- name: CODER_DANGEROUS_ALLOW_PATH_APP_SITE_OWNER_ACCESS\n  value: \"true\"","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"code","literal":"resource \"coder_app\" \"code-server\" {\n  ...\n  share        = \"authenticated\"\n  ...\n}","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"code","literal":"coder_app","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"code","literal":"share","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"code","literal":"authenticated","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"code","literal":"code-server","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"}]
sources: [{"chunkId":"tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment","url":"/docs/tutorials/faqs#i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment","anchor":"i-want-to-allow-code-server-to-be-accessible-by-other-users-in-my-deployment"}]
---

Although sharing a web IDE is discouraged, it explains the required deployment settings to allow path-based app sharing (including owner access) plus setting the app's share option to authenticated so other users can reach code-server.
