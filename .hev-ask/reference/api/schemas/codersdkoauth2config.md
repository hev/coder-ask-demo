---
id: "reference/api/schemas#codersdkoauth2config"
title: "Schemas"
heading: "codersdk.OAuth2Config"
group: "Reference"
order: 1601
url: "/docs/reference/api/schemas#codersdkoauth2config"
anchor: "codersdkoauth2config"
terms: ["codersdk","oauth2config","configuration","block","auth2","settings","coder","public","github","allow","everyone","true","signups","allowed","orgs","string","teams","client","secret","default","provider","enable","device","flow","enterprise","base","oauth2githubconfig","alloweveryone","allowsignups","allowedorgs","allowedteams","clientid","clientsecret","defaultproviderenable","deviceflow","enterprisebaseurl","properties","name","type","required"]
hash: "dba379007442ab66e706510a9c7d704f8a160562aeaaab3ce194606673d7dfc2"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"github\": {\n    \"allow_everyone\": true,\n    \"allow_signups\": true,\n    \"allowed_orgs\": [\n      \"string\"\n    ],\n    \"allowed_teams\": [\n      \"string\"\n    ],\n    \"client_id\": \"string\",\n    \"client_secret\": \"string\",\n    \"default_provider_enable\": true,\n    \"device_flow\": true,\n    \"enterprise_base_url\": \"string\"\n  }\n}","chunkId":"reference/api/schemas#codersdkoauth2config"},{"kind":"code","literal":"github","chunkId":"reference/api/schemas#codersdkoauth2config"},{"kind":"value","literal":"codersdk.OAuth2Config","chunkId":"reference/api/schemas#codersdkoauth2config"},{"kind":"value","literal":"codersdk.OAuth2GithubConfig","chunkId":"reference/api/schemas#codersdkoauth2config"}]
sources: [{"chunkId":"reference/api/schemas#codersdkoauth2config","url":"/docs/reference/api/schemas#codersdkoauth2config","anchor":"codersdkoauth2config"}]
---

Configuration block for o auth2 settings in the Coder SDK / public API.
