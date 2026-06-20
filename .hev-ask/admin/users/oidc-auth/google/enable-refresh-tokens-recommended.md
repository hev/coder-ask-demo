---
id: "admin/users/oidc-auth/google#enable-refresh-tokens-recommended"
title: "Google"
heading: "Enable refresh tokens (recommended)"
group: "Administration"
order: 624
url: "/docs/admin/users/oidc-auth/google#enable-refresh-tokens-recommended"
anchor: "enable-refresh-tokens-recommended"
terms: ["enable","refresh","tokens","recommended","explains","google","issues","auth","parameters","keep","standard","scopes","specific","users","back","once","coder","oidc","openid","profile","email","params","access","type","offline","prompt","consent","uses","issue","configure","coderoidcscopes","coderoidcauthurlparams","accesstype","after","changing","settings","must","obtain","learn","more"]
hash: "741d7aa86be2aa886a743da5352aa814bd06acd2a4b09b56d36f70f440dbb956"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Keep standard scopes\nCODER_OIDC_SCOPES=openid,profile,email\n# Add Google-specific auth URL params\nCODER_OIDC_AUTH_URL_PARAMS='{\"access_type\": \"offline\", \"prompt\": \"consent\"}'","chunkId":"admin/users/oidc-auth/google#enable-refresh-tokens-recommended"}]
sources: [{"chunkId":"admin/users/oidc-auth/google#enable-refresh-tokens-recommended","url":"/docs/admin/users/oidc-auth/google#enable-refresh-tokens-recommended","anchor":"enable-refresh-tokens-recommended"}]
---

Explains that Google issues refresh tokens via auth-URL parameters, so you keep the standard scopes and add Google-specific parameters, then have users log out and back in once.
