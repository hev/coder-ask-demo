---
title: "organizations"
description: "Organization related commands"
group: "Reference"
order: 325
---

Organization related commands

Aliases:

* organization
* org
* orgs

## Usage

```console
coder organizations [flags] [subcommand]
```

## Subcommands

| Name                                                 | Purpose                                                                                                                                                        |
|------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [<code>show</code>](/docs/reference/cli/organizations_show)         | Show the organization. Using "selected" will show the selected organization from the "--org" flag. Using "me" will show all organizations you are a member of. |
| [<code>list</code>](/docs/reference/cli/organizations_list)         | List all organizations                                                                                                                                         |
| [<code>create</code>](/docs/reference/cli/organizations_create)     | Create a new organization.                                                                                                                                     |
| [<code>delete</code>](/docs/reference/cli/organizations_delete)     | Delete an organization                                                                                                                                         |
| [<code>members</code>](/docs/reference/cli/organizations_members)   | Manage organization members                                                                                                                                    |
| [<code>roles</code>](/docs/reference/cli/organizations_roles)       | Manage organization roles.                                                                                                                                     |
| [<code>settings</code>](/docs/reference/cli/organizations_settings) | Manage organization settings.                                                                                                                                  |

## Options

### -O, --org

|             |                                  |
|-------------|----------------------------------|
| Type        | <code>string</code>              |
| Environment | <code>$CODER_ORGANIZATION</code> |

Select which organization (uuid or name) to use.
