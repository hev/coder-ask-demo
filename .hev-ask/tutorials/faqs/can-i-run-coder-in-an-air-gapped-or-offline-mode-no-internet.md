---
id: "tutorials/faqs#can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet"
title: "FAQs"
heading: "Can I run Coder in an air-gapped or offline mode? (no Internet)?"
group: "Tutorials"
order: 2616
url: "/docs/tutorials/faqs#can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet"
anchor: "can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet"
terms: ["coder","gapped","offline","mode","internet","confirms","because","bundles","terraform","must","rebuild","container","required","providers","baked","either","stun","server","disable","route","traffic","through","control","plane","derp","proxy","deployed","product","binary","assume","access","during","installation","docs","outline","rebuilding","built","well","direct","networking"]
hash: "97455575d80b63928bd5783a3e55b89d609040976a678d6de89f3eac90140654"
mode: "agent-primary"
facts: [{"kind":"value","literal":"terraform.io","chunkId":"tutorials/faqs#can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet"}]
sources: [{"chunkId":"tutorials/faqs#can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet","url":"/docs/tutorials/faqs#can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet","anchor":"can-i-run-coder-in-an-air-gapped-or-offline-mode-no-internet"}]
---

Confirms Coder can run air-gapped, but because it bundles Terraform you must rebuild the Coder container with Terraform and any required providers baked in, and either run your own STUN server or disable STUN and route traffic through the control plane's DERP proxy.
