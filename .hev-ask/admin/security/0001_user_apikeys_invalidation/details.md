---
id: "admin/security/0001_user_apikeys_invalidation#details"
title: "API Tokens of deleted users not invalidated"
heading: "Details"
group: "Administration"
order: 339
url: "/docs/admin/security/0001_user_apikeys_invalidation#details"
anchor: "details"
terms: ["details","describes","root","cause","authenticating","request","coder","failed","check","whether","belonged","deleted","user","those","keys","were","invalidated","deletion","incorrectly","invalidate","belonging","their","corresponds"]
hash: "5b3098c491a1173f18b4d85279cf560e5c5a537e387012d455ddb37f04d6e136"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"admin/security/0001_user_apikeys_invalidation#details","url":"/docs/admin/security/0001_user_apikeys_invalidation#details","anchor":"details"}]
---

Describes the root cause: when authenticating a request by API key, Coder failed to check whether the key belonged to a deleted user, so those keys were not invalidated on deletion.
