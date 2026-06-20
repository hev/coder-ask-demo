---
id: "admin/monitoring/notifications#custom-notifications"
title: "Notifications"
heading: "Custom notifications"
group: "Administration"
order: 256
url: "/docs/admin/monitoring/notifications#custom-notifications"
anchor: "custom-notifications"
terms: ["custom","notifications","explains","messages","user","sends","themselves","coder","surface","results","long","running","tasks","state","changes","notes","recipient","always","requesting","shows","example","uses","scripts","templates","push","template","complete","version","uploaded","bash","pipefail","make","test","output","tests","succeeded","success","else","failures","grep"]
hash: "9dbfcf1eef57fde025bd938fc4983922e7bb7b4e17bd15d1e000c5a81879a5bf"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder templates push -y \u0026\u0026 coder notifications custom \"Template push complete\" \"Template version uploaded.\"","chunkId":"admin/monitoring/notifications#custom-notifications"},{"kind":"code","literal":"#!/usr/bin/env bash\nset -o pipefail\n\nif make test 2\u003e\u00261 | tee test_output.log; then\n  coder notifications custom \"Tests Succeeded\" $'Test results:\\n  • ✅ success'\nelse\n  failures=$(grep -Po '\\d+(?=\\s+failures)' test_output.log | tail -n1 || echo 0)\n  coder notifications custom \"Tests Failed\" $'Test results:\\n  • ❌ failed ('\"$failures\"' tests failed)'\n  exit 1\nfi","chunkId":"admin/monitoring/notifications#custom-notifications"},{"kind":"code","literal":"coder notifications custom \u003ctitle\u003e \u003cmessage\u003e","chunkId":"admin/monitoring/notifications#custom-notifications"}]
sources: [{"chunkId":"admin/monitoring/notifications#custom-notifications","url":"/docs/admin/monitoring/notifications#custom-notifications","anchor":"custom-notifications"}]
---

Explains custom notifications, ad-hoc messages a user sends to themselves via the Coder CLI to surface results of long-running tasks or state changes. Notes the recipient is always the requesting user and shows example uses in scripts.
