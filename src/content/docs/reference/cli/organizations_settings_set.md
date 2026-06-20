---
title: "organizations settings set"
description: "Update specified organization setting."
group: "Reference"
order: 339
---

Update specified organization setting.

## Usage

```console
coder organizations settings set
```

## Description

```console
  - Update group sync settings.:

     $ coder organization settings set groupsync < input.json
```

## Subcommands

| Name                                                                                | Purpose                                                                  |
|-------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| [<code>group-sync</code>](/docs/reference/cli/organizations_settings_set_group-sync)               | Group sync settings to sync groups from an IdP.                          |
| [<code>role-sync</code>](/docs/reference/cli/organizations_settings_set_role-sync)                 | Role sync settings to sync organization roles from an IdP.               |
| [<code>organization-sync</code>](/docs/reference/cli/organizations_settings_set_organization-sync) | Organization sync settings to sync organization memberships from an IdP. |
| [<code>workspace-sharing</code>](/docs/reference/cli/organizations_settings_set_workspace-sharing) | Workspace sharing settings for the organization.                         |
