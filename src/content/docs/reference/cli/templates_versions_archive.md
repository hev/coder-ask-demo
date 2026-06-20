---
title: "templates versions archive"
description: "Archive a template version(s)."
group: "Reference"
order: 422
---

Archive a template version(s).

## Usage

```console
coder templates versions archive [flags] <template-name> [template-version-names...] 
```

## Options

### -y, --yes

|      |                   |
|------|-------------------|
| Type | <code>bool</code> |

Bypass confirmation prompts.

### -O, --org

|             |                                  |
|-------------|----------------------------------|
| Type        | <code>string</code>              |
| Environment | <code>$CODER_ORGANIZATION</code> |

Select which organization (uuid or name) to use.
