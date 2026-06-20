---
id: "admin/external-auth#oauth-provider"
title: "External Authentication"
heading: "OAuth provider"
group: "Administration"
order: 96
url: "/docs/admin/external-auth#oauth-provider"
anchor: "oauth-provider"
terms: ["oauth","provider","walks","through","configuring","github","including","setting","callback","match","identifier","deactivating","webhooks","choosing","fine","grained","permissions","installing","organization","making","public","other","users","link","install","plus","surfacing","coder","external","auth","https","apps","slug","installations","example","primary","workflows","docs","githubusercontent","register"]
hash: "ca32bb6f876e8da688f4fd4c0bd3f7262e5cd4c0959fe7d12453898513ef3842"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_APP_INSTALL_URL=https://github.com/apps/\u003cyour-app-slug\u003e/installations/new","chunkId":"admin/external-auth#oauth-provider"},{"kind":"code","literal":"https://coder.example.com/external-auth/primary-github/callback","chunkId":"admin/external-auth#oauth-provider"},{"kind":"code","literal":"primary-github","chunkId":"admin/external-auth#oauth-provider"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_ID","chunkId":"admin/external-auth#oauth-provider"},{"kind":"code","literal":".github/workflows/","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"docs.github.com","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"github-app-register.png","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"github-app-permissions.png","chunkId":"admin/external-auth#oauth-provider"},{"kind":"value","literal":"github-app-install.png","chunkId":"admin/external-auth#oauth-provider"}]
sources: [{"chunkId":"admin/external-auth#oauth-provider","url":"/docs/admin/external-auth#oauth-provider","anchor":"oauth-provider"}]
---

Walks through configuring a GitHub OAuth (App) provider, including setting the callback URL to match the provider identifier, deactivating webhooks, choosing fine-grained permissions, installing the app for an organization, and making the app public so other users can link and install it, plus surfacing an install link in the Coder UI.
