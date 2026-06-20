---
id: "admin/security/secrets#dynamic-secrets"
title: "Secrets"
heading: "Dynamic Secrets"
group: "Administration"
order: 361
url: "/docs/admin/security/secrets#dynamic-secrets"
anchor: "dynamic-secrets"
terms: ["dynamic","secrets","explains","tied","workspace","lifecycle","auto","injected","simplifying","things","both","users","security","team","notes","approach","limited","services","terraform","providers","mentions","provisioning","cloud","service","account","catch","alternative","resource","twilio","acxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx","friendly","name","test","coder","agent","main","access","secret","registry","attached"]
hash: "6a00fa69ebc2bb4ba77bf5bf7e54a600d15c09409c5c577ad7b4961b82da041f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"twilio_iam_api_key\" \"api_key\" {\n  account_sid   = \"ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX\"\n  friendly_name = \"Test API Key\"\n}\n\nresource \"coder_agent\" \"main\" {\n  # ...\n  env = {\n    # Let users access the secret via $TWILIO_API_SECRET\n    TWILIO_API_SECRET = \"${twilio_iam_api_key.api_key.secret}\"\n  }\n}","chunkId":"admin/security/secrets#dynamic-secrets"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/security/secrets#dynamic-secrets"},{"kind":"value","literal":"e.g","chunkId":"admin/security/secrets#dynamic-secrets"}]
sources: [{"chunkId":"admin/security/secrets#dynamic-secrets","url":"/docs/admin/security/secrets#dynamic-secrets","anchor":"dynamic-secrets"}]
---

Explains dynamic secrets, which are tied to the workspace lifecycle and auto-injected, simplifying things for both users and the security team. Notes the approach is limited to services with Terraform providers, and mentions provisioning a per-workspace cloud service account as a catch-all alternative.
