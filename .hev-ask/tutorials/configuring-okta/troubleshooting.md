---
id: "tutorials/configuring-okta#troubleshooting"
title: "Configuring Okta"
heading: "Troubleshooting"
group: "Tutorials"
order: 2605
url: "/docs/tutorials/configuring-okta#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","okta","oidc","focused","hourly","session","timeouts","caused","missing","offline","access","scope","restart","coder","users","authenticate","obtain","refresh","tokens","verify","persist","beyond","token","lifetime","scopes","logged","every","hour","symptoms","experience","approximately","must","cause","offlineaccess","coderoidcscopes","solution","configuration","deployment","existing","logout"]
hash: "4c01fdd2f261aa6c26752222438f7b1ff073f91d436701fe9f3b13d0a8cb946f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"offline_access","chunkId":"tutorials/configuring-okta#troubleshooting"},{"kind":"code","literal":"CODER_OIDC_SCOPES","chunkId":"tutorials/configuring-okta#troubleshooting"}]
sources: [{"chunkId":"tutorials/configuring-okta#troubleshooting","url":"/docs/tutorials/configuring-okta#troubleshooting","anchor":"troubleshooting"}]
---

Troubleshooting Okta OIDC, focused on hourly session timeouts caused by a missing offline-access scope; the fix is to add that scope, restart Coder, have users re-authenticate to obtain refresh tokens, and verify tokens persist beyond the access-token lifetime.
