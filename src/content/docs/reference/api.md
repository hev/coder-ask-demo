---
title: "REST API"
description: "Learn how to use Coderd API"
group: "Reference"
order: 252
---

Get started with the Coder API:

## Quickstart

Generate a token on your Coder deployment by visiting:

````shell
https://coder.example.com/settings/tokens
````

List your workspaces

````shell
# CLI
curl https://coder.example.com/api/v2/workspaces?q=owner:me \
-H "Coder-Session-Token: <your-token>"
````

## Use cases

See some common [use cases](/docs/reference#use-cases) for the REST API.

## Sections

  This page is rendered on https://coder.com/docs/reference/api. Refer to the other documents in the `api/` directory.
