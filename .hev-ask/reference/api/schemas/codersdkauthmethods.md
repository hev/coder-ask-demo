---
id: "reference/api/schemas#codersdkauthmethods"
title: "Schemas"
heading: "codersdk.AuthMethods"
group: "Reference"
order: 1430
url: "/docs/reference/api/schemas#codersdkauthmethods"
anchor: "codersdkauthmethods"
terms: ["codersdk","authmethods","schema","describing","auth","methods","object","coder","public","github","default","provider","configured","true","enabled","oidc","iconurl","string","signintext","password","terms","service","githubauthmethod","oidcauthmethod","authmethod","defaultproviderconfigured","termsofserviceurl","properties","name","type","required","restrictions","description","false"]
hash: "e6f1e34a4a0ff0983cf994c3fa9caadcffcec79f9aa7a31a5704449463761da5"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"github\": {\n    \"default_provider_configured\": true,\n    \"enabled\": true\n  },\n  \"oidc\": {\n    \"enabled\": true,\n    \"iconUrl\": \"string\",\n    \"signInText\": \"string\"\n  },\n  \"password\": {\n    \"enabled\": true\n  },\n  \"terms_of_service_url\": \"string\"\n}","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"code","literal":"github","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"code","literal":"oidc","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"code","literal":"password","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"code","literal":"terms_of_service_url","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"value","literal":"codersdk.AuthMethods","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"value","literal":"codersdk.GithubAuthMethod","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"value","literal":"codersdk.OIDCAuthMethod","chunkId":"reference/api/schemas#codersdkauthmethods"},{"kind":"value","literal":"codersdk.AuthMethod","chunkId":"reference/api/schemas#codersdkauthmethods"}]
sources: [{"chunkId":"reference/api/schemas#codersdkauthmethods","url":"/docs/reference/api/schemas#codersdkauthmethods","anchor":"codersdkauthmethods"}]
---

Schema describing the auth methods object in the Coder SDK / public API.
