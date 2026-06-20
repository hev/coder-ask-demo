---
title: "tokens"
description: "Manage personal access tokens"
group: "Reference"
order: 426
---

Manage personal access tokens

Aliases:

* token

## Usage

```console
coder tokens
```

## Description

```console
Tokens are used to authenticate automated clients to Coder.
  - Create a token for automation:

     $ coder tokens create

  - List your tokens:

     $ coder tokens ls

  - Create a scoped token:

     $ coder tokens create --scope workspace:read --allow workspace:<uuid>

  - Remove a token by ID:

     $ coder tokens rm WuoWs4ZsMX
```

## Subcommands

| Name                                      | Purpose                                    |
|-------------------------------------------|--------------------------------------------|
| [<code>create</code>](/docs/reference/cli/tokens_create) | Create a token                             |
| [<code>list</code>](/docs/reference/cli/tokens_list)     | List tokens                                |
| [<code>view</code>](/docs/reference/cli/tokens_view)     | Display detailed information about a token |
| [<code>remove</code>](/docs/reference/cli/tokens_remove) | Expire or delete a token                   |
