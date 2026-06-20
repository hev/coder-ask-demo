---
title: "Web IDEs and Coder Apps"
description: "Access your workspace with IDEs in the browser"
group: "User Guides"
order: 46
---

By default, Coder workspaces allow connections via:

- Web terminal
- [SSH](/docs/user-guides/workspace-access#ssh)

It's common to also connect via web IDEs for uses cases like zero trust
networks, data science, contractors, and infrequent code contributors.

![Row of IDEs](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/ide-row.png)

In Coder, web IDEs are defined as
[coder_app](https://registry.terraform.io/providers/coder/coder/latest/docs/resources/app)
resources in the template. With our generic model, any web application can be
used as a Coder application. For example:

To learn more about configuring IDEs in templates, see our docs on
[template administration](/docs/admin/templates).

![External URLs](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/external-apps.png)

## code-server

[`code-server`](https://github.com/coder/code-server) is our supported method of
running VS Code in the web browser. You can read more in our
[documentation for code-server](https://coder.com/docs/code-server).

![code-server in a workspace](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/code-server-ide.png)

## VS Code Web

We also support Microsoft's official product for using VS Code in the browser. A
template administrator can add it by following the
[Extending Templates](/docs/admin/templates/extending-templates/web-ides#vs-code-web)
guide.

![VS Code Web in Coder](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/vscode-web.gif)

## Jupyter Notebook

Jupyter Notebook is a web-based interactive computing platform. A template
administrator can add it by following the
[Extending Templates](/docs/admin/templates/extending-templates/web-ides#jupyter-notebook)
guide.

![Jupyter Notebook in Coder](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/jupyter-notebook.png)

## JupyterLab

In addition to Jupyter Notebook, you can use Jupyter lab in your workspace. A
template administrator can add it by following the
[Extending Templates](/docs/admin/templates/extending-templates/web-ides#jupyterlab)
guide.

![JupyterLab in Coder](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/jupyter.png)

## RStudio

RStudio is a popular IDE for R programming language. A template administrator
can add it to your workspace by following the
[Extending Templates](/docs/admin/templates/extending-templates/web-ides#rstudio)
guide.

![RStudio in Coder](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/rstudio-port-forward.png)

## Airflow

Apache Airflow is an open-source workflow management platform for data
engineering pipelines. A template administrator can add it by following the
[Extending Templates](/docs/admin/templates/extending-templates/web-ides#airflow)
guide.

![Airflow in Coder](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/airflow-port-forward.png)

## SSH Fallback

If you prefer to run web IDEs in localhost, you can port forward using
[SSH](/docs/user-guides/workspace-access#ssh) or the Coder CLI `port-forward` sub-command. Some web IDEs
may not support URL base path adjustment so port forwarding is the only
approach.
