---
id: "user-guides/user-secrets#update-a-secret"
title: "User secrets"
heading: "Update a secret"
group: "User Guides"
order: 2767
url: "/docs/user-guides/user-secrets#update-a-secret"
anchor: "update-a-secret"
terms: ["update","secret","explains","updating","value","description","environment","variable","file","targets","requiring","least","field","change","examples","changing","renaming","clearing","target","echo","coder","clear","injection","while","keeping","must","specified","newapikey"]
hash: "138cdeb2586a43c17896bf8bba821b9d81bca710f5a7cca05963c247554da3a1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Update a secret value.\necho -n \"$NEW_API_KEY\" | coder secret update api-key\n\n# Change the environment variable target.\ncoder secret update api-key --env NEW_API_KEY\n\n# Clear the file injection target while keeping the secret.\ncoder secret update api-key --file \"\"","chunkId":"user-guides/user-secrets#update-a-secret"},{"kind":"code","literal":"coder secret update","chunkId":"user-guides/user-secrets#update-a-secret"},{"kind":"code","literal":"--value","chunkId":"user-guides/user-secrets#update-a-secret"},{"kind":"code","literal":"--description","chunkId":"user-guides/user-secrets#update-a-secret"},{"kind":"code","literal":"--env","chunkId":"user-guides/user-secrets#update-a-secret"},{"kind":"code","literal":"--file","chunkId":"user-guides/user-secrets#update-a-secret"}]
sources: [{"chunkId":"user-guides/user-secrets#update-a-secret","url":"/docs/user-guides/user-secrets#update-a-secret","anchor":"update-a-secret"}]
---

Explains updating a secret's value, description, or environment-variable and file targets, requiring at least one field to change, with examples for changing the value, renaming the variable, and clearing the file target.
