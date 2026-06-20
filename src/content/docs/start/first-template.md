---
title: "Your first template"
description: "A common way to create a template is to begin with a starter template then modify it for your needs. Coder makes this easy with starter templates for popular de"
group: "About"
order: 9007
---

A common way to create a template is to begin with a starter template then
modify it for your needs. Coder makes this easy with starter templates for
popular development targets like Docker, Kubernetes, Azure, and so on. Once your
template is up and running, you can edit it in the Coder dashboard. Coder even
handles versioning for you so you can publish official updates or revert to
previous versions.

In this tutorial, you'll create your first template from the Docker starter
template.

## Before you start

Use the [previous section](/docs/start/local-deploy) of this guide to set up
[Docker](https://docs.docker.com/get-docker/) and [Coder](/docs/install/cli) on
your local machine to continue.

## 1. Log in to Coder

In your web browser, go to your Coder dashboard using the URL provided during
setup to log in.

## 2. Choose a starter template

Select **Templates** to see the **Starter Templates**. Use the **Docker
Containers** template by pressing **Use Template**.

![Starter Templates UI](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/start/starter-templates.png)

You can also a find a comprehensive list of starter templates in **Templates**
-> **Create Template** -> **Starter Templates**. s

## 3. Create your template

In **Create template**, fill in **Name** and **Display name**, then select
**Create template**.

![Creating a template](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/start/create-template.png)

TODO:

- add CLI guide for making a new template
- refactor text below to be more beginner-friendly

## 6. Modify your template

Now you can modify your template to suit your team's needs.

Let's replace the `golang` package in the Docker image with the `python3`
package. You can do this by editing the template's `Dockerfile` directly in your
web browser.

In the Coder dashboard, select **Templates** then your first template.

![Selecting the first template](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/select-template.png)

In the drop-down menu, select **Edit files**.

![Edit template files](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/edit-files.png)

Expand the **build** directory and select **Dockerfile**.

![Selecting source code](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/source-code.png)

Edit `build/Dockerfile` to replace `golang` with `python3`.

![Editing source code](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/edit-source-code.png)

Select **Build template** and wait for Coder to prepare the template for
workspaces.

![Building a template](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/build-template.png)

Select **Publish version**. In the **Publish new version** dialog, make sure
**Promote to active version** is checked then select **Publish**.

![Publish a template](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/templates/publish.png)

Now when developers create a new workspace from this template, they can use
Python 3 instead of Go.

For developers with workspaces that were created with a previous version of your
template, Coder will notify them that there's a new version of the template.

You can also handle
[change management](/docs/admin/templates/managing-templates/change-management)
through your own repo and continuous integration.

## Next steps

- [Setting up templates](/docs/admin/templates/creating-templates)
