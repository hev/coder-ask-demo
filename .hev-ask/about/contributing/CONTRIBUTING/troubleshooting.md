---
id: "about/contributing/CONTRIBUTING#troubleshooting"
title: "Contributing"
heading: "Troubleshooting"
group: "About"
order: 29
url: "/docs/about/contributing/CONTRIBUTING#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","offers","fixes","common","development","problems","including","resolving","database","migration","mismatches","after","switching","branches","rolling","back","resetting","working","around","direnv","related","error","macos","roll","mismatched","migrations","preserves","data","scripts","develop","rollback","wipe","start","fresh","reset","mkdir","tmpdir","creating","directory","shell"]
hash: "c784fa562ac02802096b84edcbb3da7fdb1fb47fc48fa25d368bc2809c460bb0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Roll back the mismatched migrations (preserves your dev data):\n./scripts/develop.sh --db-rollback\n\n# Or wipe the database and start fresh:\n./scripts/develop.sh --db-reset","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"use nix\nmkdir -p \"$TMPDIR\"","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"./scripts/develop.sh","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"error: creating directory","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"nix-shell","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"coder","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":"mkdir","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"code","literal":".envrc","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"},{"kind":"value","literal":"github.com","chunkId":"about/contributing/CONTRIBUTING#troubleshooting"}]
sources: [{"chunkId":"about/contributing/CONTRIBUTING#troubleshooting","url":"/docs/about/contributing/CONTRIBUTING#troubleshooting","anchor":"troubleshooting"}]
---

Offers fixes for common development problems, including resolving database migration mismatches after switching branches by rolling back or resetting the database, and working around a direnv-related Nix error on macOS.
