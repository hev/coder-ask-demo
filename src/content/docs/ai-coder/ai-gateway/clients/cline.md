---
title: "Cline"
description: "Configure Cline to use AI Gateway"
group: "Run AI Coding Agents in Coder"
order: 207
---

> **Note**
> AI Gateway requires the [AI Governance Add-On](/docs/ai-coder/ai-governance).
> As of Coder v2.32, deployments without the add-on will not be able to
> access AI Gateway.

Cline supports both OpenAI and Anthropic models and can be configured to use AI Gateway by setting providers.

## Configuration

To configure Cline to use AI Gateway, follow these steps:
![Cline Settings](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/aibridge/clients/cline-setup.png)

## Centralized API Key

### OpenAI Compatible

1. Open Cline in VS Code.
1. Go to **Settings**.
1. **API Provider**: Select **OpenAI Compatible**.
1. **Base URL**: Enter `https://coder.example.com/api/v2/aibridge/openai/v1`.
1. **OpenAI Compatible API Key**: Enter your **[Coder API token](/docs/admin/users/sessions-tokens#generate-a-long-lived-api-token-on-behalf-of-yourself)**.
1. **Model ID** (Optional): Enter the model you wish to use (e.g., `gpt-5.2-codex`).

![Cline OpenAI Settings](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/aibridge/clients/cline-openai.png)

### Anthropic

1. Open Cline in VS Code.
1. Go to **Settings**.
1. **API Provider**: Select **Anthropic**.
1. **Anthropic API Key**: Enter your **Coder API token**.
1. **Base URL**: Enter `https://coder.example.com/api/v2/aibridge/anthropic` after checking **_Use custom base URL_**.
1. **Model ID** (Optional): Select your desired Claude model.

![Cline Anthropic Settings](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/aibridge/clients/cline-anthropic.png)

## BYOK (Personal API Key)

### OpenAI Compatible

1. Open Cline in VS Code.
1. Go to **Settings**.
1. **API Provider**: Select **OpenAI Compatible**.
1. **Base URL**: Enter `https://coder.example.com/api/v2/aibridge/openai/v1`.
1. **OpenAI Compatible API Key**: Enter your personal OpenAI API key.
1. **Model ID** (Optional): Enter the model you wish to use (e.g., `gpt-5.2-codex`).
1. **Custom Headers**: Add `X-Coder-AI-Governance-Token` with your **[Coder API token](/docs/admin/users/sessions-tokens#generate-a-long-lived-api-token-on-behalf-of-yourself)**.

![Cline BYOK OpenAI Settings](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/aibridge/clients/cline-byok-openai.png)

**References:** [Cline Configuration](https://github.com/cline/cline)
