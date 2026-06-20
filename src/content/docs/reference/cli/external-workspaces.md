---
title: "external-workspaces"
description: "Create or manage external workspaces"
group: "Reference"
order: 295
---

Create or manage external workspaces

## Usage

```console
coder external-workspaces [flags] [subcommand]
```

## Subcommands

| Name                                                                           | Purpose                                    |
|--------------------------------------------------------------------------------|--------------------------------------------|
| [<code>create</code>](/docs/reference/cli/external-workspaces_create)                         | Create a new external workspace            |
| [<code>agent-instructions</code>](/docs/reference/cli/external-workspaces_agent-instructions) | Get the instructions for an external agent |
| [<code>list</code>](/docs/reference/cli/external-workspaces_list)                             | List external workspaces                   |

## Options

### -O, --org

|             |                                  |
|-------------|----------------------------------|
| Type        | <code>string</code>              |
| Environment | <code>$CODER_ORGANIZATION</code> |

Select which organization (uuid or name) to use.
