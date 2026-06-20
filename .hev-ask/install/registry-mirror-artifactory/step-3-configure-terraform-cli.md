---
id: "install/registry-mirror-artifactory#step-3-configure-terraform-cli"
title: "Mirror Coder Registry with Artifactory"
heading: "Step 3: Configure Terraform CLI"
group: "Tutorials"
order: 1061
url: "/docs/install/registry-mirror-artifactory#step-3-configure-terraform-cli"
anchor: "step-3-configure-terraform-cli"
terms: ["step","configure","terraform","covers","configuring","config","file","resolve","modules","through","artifactory","including","host","services","block","credentials","notes","explicit","required","module","paths","https","coder","registry","token","terraformrc","appdata","example","mycompany","jfrog","create","update","configuration","linux","macos","windows","replace","hostname","access","read"]
hash: "7f6e5eb93398cd4a7fd5db6ecb3f2a66fc259ad1982576c987335e3f08bfb30d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"host \"\u003cyour-artifactory-host\u003e\" {\n  services = {\n    \"modules.v1\" = \"https://\u003cyour-artifactory-host\u003e/artifactory/api/terraform/coder-registry/v1/modules/\"\n  }\n}\n\ncredentials \"\u003cyour-artifactory-host\u003e\" {\n  token = \"\u003cyour-artifactory-token\u003e\"\n}","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"~/.terraformrc","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"%APPDATA%\\terraform.rc","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"\u003cyour-artifactory-host\u003e","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"artifactory.example.com","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"mycompany.jfrog.io","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"\u003cyour-artifactory-token\u003e","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"coder-registry","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"host","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"code","literal":"services","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"},{"kind":"value","literal":"e.g","chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli"}]
sources: [{"chunkId":"install/registry-mirror-artifactory#step-3-configure-terraform-cli","url":"/docs/install/registry-mirror-artifactory#step-3-configure-terraform-cli","anchor":"step-3-configure-terraform-cli"}]
---

Covers configuring the Terraform CLI config file to resolve modules through Artifactory, including the host services block and credentials, and notes why an explicit host block is required for Artifactory's module paths.
