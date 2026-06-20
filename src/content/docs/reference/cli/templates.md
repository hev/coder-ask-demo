---
title: "templates"
description: "Manage templates"
group: "Reference"
order: 410
---

Manage templates

Aliases:

* template

## Usage

```console
coder templates
```

## Description

```console
Templates are written in standard Terraform and describe the infrastructure for workspaces
  - Create or push an update to the template. Your developers can update their
workspaces:

     $ coder templates push my-template
```

## Subcommands

| Name                                             | Purpose                                                                          |
|--------------------------------------------------|----------------------------------------------------------------------------------|
| [<code>create</code>](/docs/reference/cli/templates_create)     | DEPRECATED: Create a template from the current directory or as specified by flag |
| [<code>edit</code>](/docs/reference/cli/templates_edit)         | Edit the metadata of a template by name.                                         |
| [<code>init</code>](/docs/reference/cli/templates_init)         | Get started with a templated template.                                           |
| [<code>list</code>](/docs/reference/cli/templates_list)         | List all the templates available for the organization                            |
| [<code>push</code>](/docs/reference/cli/templates_push)         | Create or update a template from the current directory or as specified by flag   |
| [<code>versions</code>](/docs/reference/cli/templates_versions) | Manage different versions of the specified template                              |
| [<code>presets</code>](/docs/reference/cli/templates_presets)   | Manage presets of the specified template                                         |
| [<code>delete</code>](/docs/reference/cli/templates_delete)     | Delete templates                                                                 |
| [<code>pull</code>](/docs/reference/cli/templates_pull)         | Download the active, latest, or specified version of a template to a path.       |
| [<code>archive</code>](/docs/reference/cli/templates_archive)   | Archive unused or failed template versions from a given template(s)              |
