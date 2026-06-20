---
title: "secret"
description: "Manage secrets"
group: "Reference"
order: 374
---

Manage secrets

Aliases:

* secrets

## Usage

```console
coder secret
```

## Description

```console
  - Create a secret:

     $ printf %s "$MYCLI_API_KEY" | coder secret create api-key --description "API key for workspace tools" --env API_KEY --file "~/.api-key"

  - Update a secret:

     $ echo -n "$NEW_SECRET_VALUE" | coder secret update api-key --description "Rotated API key" --env API_KEY --file "~/.api-key"

  - List your secrets:

     $ coder secret list

  - Show a specific secret:

     $ coder secret list api-key

  - Delete a secret:

     $ coder secret delete api-key
```

## Subcommands

| Name                                      | Purpose                           |
|-------------------------------------------|-----------------------------------|
| [<code>create</code>](/docs/reference/cli/secret_create) | Create a secret                   |
| [<code>update</code>](/docs/reference/cli/secret_update) | Update a secret                   |
| [<code>list</code>](/docs/reference/cli/secret_list)     | List secrets, or show one by name |
| [<code>delete</code>](/docs/reference/cli/secret_delete) | Delete a secret                   |
