---
id: "reference#quickstart"
title: "Reference"
heading: "Quickstart"
group: "Reference"
order: 1109
url: "/docs/reference#quickstart"
anchor: "quickstart"
terms: ["quickstart","showing","generate","token","deployment","settings","list","workspaces","curl","request","rest","https","coder","example","tokens","output","json","owner","session","visiting"]
hash: "3a7b014035aa4969dd5e2b3848d09dbeb39b709c0dd2f5a518f303cd9bd4caa4"
mode: "source-primary"
facts: [{"kind":"code","literal":"https://coder.example.com/settings/tokens","chunkId":"reference#quickstart"},{"kind":"code","literal":"# CLI\ncoder ls \\\n  --url https://coder.example.com \\\n  --token \u003cyour-token\u003e \\\n  --output json\n\n# REST API (with curl)\ncurl https://coder.example.com/api/v2/workspaces?q=owner:me \\\n  -H \"Coder-Session-Token: \u003cyour-token\u003e\"","chunkId":"reference#quickstart"}]
sources: [{"chunkId":"reference#quickstart","url":"/docs/reference#quickstart","anchor":"quickstart"}]
---

A quickstart for the API showing how to generate a token in the deployment settings and list workspaces via the CLI or a curl request to the REST API.
