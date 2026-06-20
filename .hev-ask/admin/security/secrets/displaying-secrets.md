---
id: "admin/security/secrets#displaying-secrets"
title: "Secrets"
heading: "Displaying Secrets"
group: "Administration"
order: 360
url: "/docs/admin/security/secrets#displaying-secrets"
anchor: "displaying-secrets"
terms: ["displaying","secrets","shows","injected","workspace","also","surfaced","coder","metadata","sensitive","items","marked","their","values","masked","resource","twilio","account","acxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx","friendly","name","test","item","username","value","administrator","password","secret","true","registry","terraform","githubusercontent","while","inject","environment","variables","show","codermetadata","produced","twilioiamapikey"]
hash: "569bb6e373059aa59fc7ed2f1faa22ff438a7c303bdef753b518304dd6ac2e7f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"twilio_iam_api_key\" \"api_key\" {\n  account_sid   = \"ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX\"\n  friendly_name = \"Test API Key\"\n}\n\nresource \"coder_metadata\" \"twilio_key\" {\n  resource_id = twilio_iam_api_key.api_key.id\n  item {\n    key   = \"Username\"\n    value = \"Administrator\"\n  }\n  item {\n    key       = \"Password\"\n    value     = twilio_iam_api_key.api_key.secret\n    sensitive = true\n  }\n}","chunkId":"admin/security/secrets#displaying-secrets"},{"kind":"code","literal":"coder_metadata","chunkId":"admin/security/secrets#displaying-secrets"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/security/secrets#displaying-secrets"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/security/secrets#displaying-secrets"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/security/secrets#displaying-secrets"},{"kind":"value","literal":"secret-metadata.PNG","chunkId":"admin/security/secrets#displaying-secrets"}]
sources: [{"chunkId":"admin/security/secrets#displaying-secrets","url":"/docs/admin/security/secrets#displaying-secrets","anchor":"displaying-secrets"}]
---

Shows that secrets injected into a workspace can also be surfaced in the workspace UI using Coder metadata, with sensitive items marked so their values are masked.
