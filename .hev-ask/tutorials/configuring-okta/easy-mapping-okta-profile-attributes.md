---
id: "tutorials/configuring-okta#easy-mapping-okta-profile-attributes"
title: "Configuring Okta"
heading: "(Easy) Mapping Okta profile attributes"
group: "Tutorials"
order: 2604
url: "/docs/tutorials/configuring-okta#easy-mapping-okta-profile-attributes"
anchor: "easy-mapping-okta-profile-attributes"
terms: ["easy","mapping","okta","profile","attributes","roles","groups","inferred","source","user","create","string","array","application","configure","coder","read","userinfo","endpoint","appropriate","role","group","fields","offline","access","githubusercontent","cannot","completely","memberships","another","option","attribute","list","found","directory","editor","default","query","oidc","pass"]
hash: "e1f836deb41afa092de4381aa91cf263dc3d292fc7025c561772a53dcc050179"
mode: "agent-primary"
facts: [{"kind":"code","literal":"/userinfo","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"code","literal":"string array","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"code","literal":"roles","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"code","literal":"groups","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"code","literal":"offline_access","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"value","literal":"v2.34.3","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"},{"kind":"value","literal":"v2.23.0","chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes"}]
sources: [{"chunkId":"tutorials/configuring-okta#easy-mapping-okta-profile-attributes","url":"/docs/tutorials/configuring-okta#easy-mapping-okta-profile-attributes","anchor":"easy-mapping-okta-profile-attributes"}]
---

When roles or groups can't be inferred from Okta groups, source them from user profile attributes: create string-array attributes, map them from the Okta profile to the application, and configure Coder to read them from the userinfo endpoint via the appropriate role/group fields and mapping.
