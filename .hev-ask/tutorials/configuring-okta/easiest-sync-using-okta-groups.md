---
id: "tutorials/configuring-okta#easiest-sync-using-okta-groups"
title: "Configuring Okta"
heading: "(Easiest) Sync using Okta Groups"
group: "Tutorials"
order: 2603
url: "/docs/tutorials/configuring-okta#easiest-sync-using-okta-groups"
anchor: "easiest-sync-using-okta-groups"
terms: ["easiest","sync","okta","groups","approach","enable","claim","application","openid","connect","token","configure","coder","scopes","group","field","consume","optionally","role","remembering","users","send","offline","access","needed","refresh","tokens","scope","include","oidc","profile","email","name","needs","match","configuration","above","user","example","some"]
hash: "7cdf2a96d9cf4fd97b80a85220b85f81df7173df1115d94c7edff38abcd7ba97"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Add the 'groups' scope and include the 'offline_access' scope for refresh tokens\nCODER_OIDC_SCOPES=openid,profile,email,offline_access,groups\n# This name needs to match the \"Claim name\" in the configuration above.\nCODER_OIDC_GROUP_FIELD=groups","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email,offline_access,groups\n# This name needs to match the \"Claim name\" in the configuration above.\nCODER_OIDC_USER_ROLE_FIELD=groups\n# Example configuration to map a group to some roles\nCODER_OIDC_USER_ROLE_MAPPING='{\"admin-group\":[\"template-admin\",\"user-admin\"]}'","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"code","literal":"claim","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"code","literal":"id_token","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"code","literal":"groups","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"code","literal":"offline_access","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"value","literal":"help.okta.com","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"value","literal":"usgp-about-groups.htm","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"value","literal":"v2.34.3","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"},{"kind":"value","literal":"v2.23.0","chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups"}]
sources: [{"chunkId":"tutorials/configuring-okta#easiest-sync-using-okta-groups","url":"/docs/tutorials/configuring-okta#easiest-sync-using-okta-groups","anchor":"easiest-sync-using-okta-groups"}]
---

Easiest approach: enable the Groups claim in the Okta application's OpenID Connect ID token, then configure Coder's scopes and group field to consume it for group and optionally role sync, remembering that users in no groups send no claim and that offline access is needed for refresh tokens.
