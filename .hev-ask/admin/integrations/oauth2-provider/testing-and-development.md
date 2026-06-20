---
id: "admin/integrations/oauth2-provider#testing-and-development"
title: "OAuth2 Provider"
heading: "Testing and Development"
group: "Administration"
order: 214
url: "/docs/admin/integrations/oauth2-provider#testing-and-development"
anchor: "testing-and-development"
terms: ["testing","development","describes","test","scripts","coder","ships","oauth2","covering","automated","suite","setup","application","interactive","browser","based","cleanup","referenced","readme","details","navigate","full","create","manual","eval","flow","clean","done","github","provides","comprehensive","more"]
hash: "8de0c4cc0ae99d602c2d600b1e072b59debe0b5913630f64976bb58bbfe2e197"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Navigate to the OAuth2 test scripts\ncd scripts/oauth2/\n\n# Run the full automated test suite\n./test-mcp-oauth2.sh\n\n# Create a test application for manual testing\neval $(./setup-test-app.sh)\n\n# Run an interactive browser-based test\n./test-manual-flow.sh\n\n# Clean up when done\n./cleanup-test-app.sh","chunkId":"admin/integrations/oauth2-provider#testing-and-development"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/oauth2-provider#testing-and-development"},{"kind":"value","literal":"README.md","chunkId":"admin/integrations/oauth2-provider#testing-and-development"}]
sources: [{"chunkId":"admin/integrations/oauth2-provider#testing-and-development","url":"/docs/admin/integrations/oauth2-provider#testing-and-development","anchor":"testing-and-development"}]
---

Describes the test scripts Coder ships for OAuth2 development, covering an automated test suite, setup of a test application, an interactive browser-based test, and cleanup, with a referenced README for details.
