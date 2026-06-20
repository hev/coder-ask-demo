---
id: "admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"
title: "GitHub Authentication"
heading: "Step 2: Configure Coder with the OAuth credentials"
group: "Administration"
order: 595
url: "/docs/admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"
anchor: "step-2-configure-coder-with-the-oauth-credentials"
terms: ["step","configure","coder","oauth","credentials","github","flags","environment","variables","helm","values","covering","sign","allowlisting","allowed","orgs","enterprise","option","everyone","recommends","requiring","auditing","across","organizations","server","oauth2","allow","signups","true","client","secret","57ebc9","02c24c","upgrade","release","name","namespace","yaml","base","sudo"]
hash: "1758760fdc7f0e8edb5df53e1efdc3800605aabed90921c75fa5c22262758c01"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --oauth2-github-allow-signups=true --oauth2-github-allowed-orgs=\"your-org\" --oauth2-github-client-id=\"8d1...e05\" --oauth2-github-client-secret=\"57ebc9...02c24c\"","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"CODER_OAUTH2_GITHUB_ALLOW_SIGNUPS=true\nCODER_OAUTH2_GITHUB_ALLOWED_ORGS=\"your-org\"\nCODER_OAUTH2_GITHUB_CLIENT_ID=\"8d1...e05\"\nCODER_OAUTH2_GITHUB_CLIENT_SECRET=\"57ebc9...02c24c\"","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"\u003e CODER_OAUTH2_GITHUB_ALLOW_EVERYONE=true\n\u003e","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"helm upgrade \u003crelease-name\u003e coder-v2/coder -n \u003cnamespace\u003e -f values.yaml","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"--oauth2-github-enterprise-base-url","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"/etc/coder.d/coder.env","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"sudo service coder restart","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"},{"kind":"code","literal":"values.yaml","chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials"}]
sources: [{"chunkId":"admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials","url":"/docs/admin/users/github-auth#step-2-configure-coder-with-the-oauth-credentials","anchor":"step-2-configure-coder-with-the-oauth-credentials"}]
---

Step two: configure Coder with the GitHub OAuth credentials via CLI flags, environment variables, or Helm values, covering sign-up allowlisting, allowed orgs, GitHub Enterprise, and an option to let everyone sign up. Recommends requiring and auditing MFA across the GitHub organizations.
