---
id: "install/registry-mirror-artifactory#step-2-verify-the-repository-configuration"
title: "Mirror Coder Registry with Artifactory"
heading: "Step 2: Verify the Repository Configuration"
group: "Tutorials"
order: 1060
url: "/docs/install/registry-mirror-artifactory#step-2-verify-the-repository-configuration"
anchor: "step-2-verify-the-repository-configuration"
terms: ["step","verify","repository","configuration","explains","verifying","mirror","querying","module","versions","through","artifactory","confirming","json","list","returned","curl","username","token","https","host","terraform","coder","registry","modules","code","server","test","proxy","should","response","listing","available"]
hash: "e775fb74519d05972c5ca430d245499a05a4a3c2449a2ac08b0d2cfe928c9ccd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -u '\u003cusername\u003e:\u003ctoken\u003e' \\\n  'https://\u003cyour-artifactory-host\u003e/artifactory/api/terraform/coder-registry/v1/modules/coder/code-server/coder/versions'","chunkId":"install/registry-mirror-artifactory#step-2-verify-the-repository-configuration"},{"kind":"code","literal":"code-server","chunkId":"install/registry-mirror-artifactory#step-2-verify-the-repository-configuration"}]
sources: [{"chunkId":"install/registry-mirror-artifactory#step-2-verify-the-repository-configuration","url":"/docs/install/registry-mirror-artifactory#step-2-verify-the-repository-configuration","anchor":"step-2-verify-the-repository-configuration"}]
---

Explains verifying the mirror by querying the module versions API through Artifactory and confirming a JSON list of versions is returned.
