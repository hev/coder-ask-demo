---
title: "templates versions"
description: "Manage different versions of the specified template"
group: "Reference"
order: 421
---

Manage different versions of the specified template

Aliases:

* version

## Usage

```console
coder templates versions
```

## Description

```console
  - List versions of a specific template:

     $ coder templates versions list my-template
```

## Subcommands

| Name                                                        | Purpose                                         |
|-------------------------------------------------------------|-------------------------------------------------|
| [<code>list</code>](/docs/reference/cli/templates_versions_list)           | List all the versions of the specified template |
| [<code>archive</code>](/docs/reference/cli/templates_versions_archive)     | Archive a template version(s).                  |
| [<code>unarchive</code>](/docs/reference/cli/templates_versions_unarchive) | Unarchive a template version(s).                |
| [<code>promote</code>](/docs/reference/cli/templates_versions_promote)     | Promote a template version to active.           |
