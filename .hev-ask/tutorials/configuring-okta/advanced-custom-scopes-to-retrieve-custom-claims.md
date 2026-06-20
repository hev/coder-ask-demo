---
id: "tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"
title: "Configuring Okta"
heading: "(Advanced) Custom scopes to retrieve custom claims"
group: "Tutorials"
order: 2602
url: "/docs/tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"
anchor: "advanced-custom-scopes-to-retrieve-custom-claims"
terms: ["advanced","custom","scopes","retrieve","claims","approach","cases","needing","create","modify","okta","authorization","server","define","scope","token","claim","roles","groups","point","coder","issuer","configure","matching","role","field","mapping","including","offline","access","refresh","tokens","default","githubusercontent","does","support","setting","application","require","functionality"]
hash: "3ff443bd826f6c084f447a278e77258c38c040ce70d30c781b59ba3f42288302"
mode: "agent-primary"
facts: [{"kind":"code","literal":"default","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"},{"kind":"code","literal":"offline_access","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"},{"kind":"code","literal":"roles","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"},{"kind":"value","literal":"v2.34.3","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"},{"kind":"value","literal":"v2.23.0","chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims"}]
sources: [{"chunkId":"tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims","url":"/docs/tutorials/configuring-okta#advanced-custom-scopes-to-retrieve-custom-claims","anchor":"advanced-custom-scopes-to-retrieve-custom-claims"}]
---

Advanced approach for cases needing custom scopes and claims: create or modify an Okta authorization server, define a scope and an ID-token claim for roles or groups, then point Coder at that authorization server's issuer URL and configure the matching scopes, role field, and role mapping (including offline access for refresh tokens).
