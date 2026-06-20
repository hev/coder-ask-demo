---
id: "reference/api#quickstart"
title: "REST API"
heading: "Quickstart"
group: "Reference"
order: 1121
url: "/docs/reference/api#quickstart"
anchor: "quickstart"
terms: ["quickstart","rest","showing","generate","token","deployment","settings","list","workspaces","curl","request","https","coder","example","tokens","owner","session","visiting","shell"]
hash: "120105b3ad8d06fece7bde8e307a43623f3259ff62560fa5ec0e94cd868f674f"
mode: "source-primary"
facts: [{"kind":"code","literal":"https://coder.example.com/settings/tokens","chunkId":"reference/api#quickstart"},{"kind":"code","literal":"# CLI\ncurl https://coder.example.com/api/v2/workspaces?q=owner:me \\\n-H \"Coder-Session-Token: \u003cyour-token\u003e\"","chunkId":"reference/api#quickstart"}]
sources: [{"chunkId":"reference/api#quickstart","url":"/docs/reference/api#quickstart","anchor":"quickstart"}]
---

A REST API quickstart showing how to generate a token in deployment settings and list your workspaces with a curl request.
