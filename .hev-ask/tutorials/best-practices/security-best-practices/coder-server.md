---
id: "tutorials/best-practices/security-best-practices#coder-server"
title: "Security - best practices"
heading: "Coder Server"
group: "Tutorials"
order: 2589
url: "/docs/tutorials/best-practices/security-best-practices#coder-server"
anchor: "coder-server"
terms: ["coder","server","securing","control","core","configure","oidc","factor","authentication","sync","scim","enforce","transit","users","capture","retain","audit","logs","disable","path","based","apps","production","favor","wildcard","subdomain","avoid","cross","site","scripting","coderd","export","true","example","dangerous","allow","sharing","owner","access","strict"]
hash: "0214dea1a4097f51a05e02b193a31f62d196d3e75e303d2a964288f3fd36a59b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd server --disable-path-apps\n   # or\n   export CODER_DISABLE_PATH_APPS=true","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"code","literal":"msg: audit_log","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"code","literal":"*.coder.example.com","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"code","literal":"--dangerous-allow-path-app-sharing","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"code","literal":"owner","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"code","literal":"--dangerous-allow-path-app-site-owner-access","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"flag","literal":"--strict-transport-security","chunkId":"tutorials/best-practices/security-best-practices#coder-server"},{"kind":"flag","literal":"--tls-address","chunkId":"tutorials/best-practices/security-best-practices#coder-server"}]
sources: [{"chunkId":"tutorials/best-practices/security-best-practices#coder-server","url":"/docs/tutorials/best-practices/security-best-practices#coder-server","anchor":"coder-server"}]
---

Securing Coder Server, the control core: configure OIDC SSO with two-factor authentication, IdP sync, and SCIM; enforce TLS in transit from users and to the server; capture and retain audit logs; and disable path-based apps in production in favor of wildcard subdomain apps to avoid cross-site scripting.
