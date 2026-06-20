---
id: "reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"
title: "Enterprise"
heading: "Revoke OAuth2 tokens (RFC 7009)"
group: "Reference"
order: 1270
url: "/docs/reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"
anchor: "revoke-oauth2-tokens-rfc-7009"
terms: ["revoke","oauth2","tokens","7009","revokes","access","refresh","token","accepting","optional","type","hint","example","request","curl","post","http","coder","server","8080","client","string","body","section","tools","ietf","code","samples","parameter","clientid","tokentypehint","parameters","name","required","description","object","true","authentication","false","about"]
hash: "e31ccb8bdfd139b3c0a679eef6852cadf556c370e25d4fdfb06d00d07a18c75b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/oauth2/revoke \\","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"client_id: string\ntoken: string\ntoken_type_hint: string","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"POST /oauth2/revoke","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"» client_id","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"» token","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"code","literal":"» token_type_hint","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009"}]
sources: [{"chunkId":"reference/api/enterprise#revoke-oauth2-tokens-rfc-7009","url":"/docs/reference/api/enterprise#revoke-oauth2-tokens-rfc-7009","anchor":"revoke-oauth2-tokens-rfc-7009"}]
---

Revokes an OAuth2 access or refresh token per RFC 7009, accepting an optional token type hint.
