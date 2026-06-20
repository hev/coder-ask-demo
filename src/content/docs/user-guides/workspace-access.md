---
title: "Access Workspaces"
description: "Connect to your Coder workspaces"
group: "User Guides"
order: 35
---

There are many ways to connect to your workspace, the options are only limited
by the template configuration.

Deployment operators can learn more about different types of workspace
connections and performance in our
[networking docs](/docs/admin/infrastructure).

You can see the primary methods of connecting to your workspace in the workspace
dashboard.

![Workspace View](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/user-guides/workspace-view-connection-annotated.png)

## Web Terminal

The Web Terminal is a browser-based terminal that provides instant access to
your workspace's shell environment. It uses [xterm.js](https://xtermjs.org/)
and WebSocket technology for a responsive terminal experience with features
like persistent sessions, Unicode support, and clickable URLs.

![Terminal Access](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/user-guides/terminal-access.png)

Read the complete [Web Terminal documentation](/docs/user-guides/workspace-access/web-terminal) for
customization options, keyboard shortcuts, and troubleshooting guides.

## SSH

### Through with the CLI

Coder will use the optimal path for an SSH connection (determined by your
deployment's [networking configuration](/docs/admin/infrastructure))
when using the CLI:

```console
coder ssh my-workspace
```

Or, you can configure plain SSH on your client below.

> **Note**
> The `coder ssh` command does not have full parity with the standard
> SSH command. For users who need the full functionality of SSH, use the
> configuration method below.

### Configure SSH

Coder generates [SSH key pairs](/docs/admin/security/secrets#ssh-keys) for
each user to simplify the setup process.

1. Use your terminal to authenticate the CLI with Coder web UI and your workspaces:

   ```bash
   coder login <accessURL>
   ```

1. Access Coder via SSH:

   ```shell
   coder config-ssh
   ```

1. Run `coder config-ssh --dry-run` if you'd like to see the changes that will be
   before you proceed:

   ```shell
   coder config-ssh --dry-run
   ```

1. Confirm that you want to continue by typing **yes** and pressing enter. If
successful, you'll see the following message:

   ```console
   You should now be able to ssh into your workspace.
   For example, try running:

   $ ssh coder.<workspaceName>
   ```

Your workspace is now accessible via `ssh coder.<workspace_name>`
(for example, `ssh coder.myEnv` if your workspace is named `myEnv`).

## Visual Studio Code

You can develop in your Coder workspace remotely with
[VS Code](https://code.visualstudio.com/download).
We support connecting with the desktop client and VS Code in the browser with [code-server](#code-server).

![Demo](https://github.com/coder/vscode-coder/raw/main/demo.gif?raw=true)

Read more details on [using VS Code in your workspace](/docs/user-guides/workspace-access/vscode).

## Cursor

[Cursor](https://cursor.sh/) is an IDE built on VS Code with enhanced AI capabilities.
Cursor connects using the Coder extension.

Read more about [using Cursor with your workspace](/docs/user-guides/workspace-access/cursor).

## Windsurf

[Windsurf](/docs/user-guides/workspace-access/windsurf) is Codeium's code editor designed for AI-assisted development.
Windsurf connects using the Coder extension.

## Antigravity

[Antigravity](https://antigravity.google/) is Google's desktop IDE.
Antigravity connects using the Coder extension.

Read more about [using Antigravity with your workspace](/docs/user-guides/workspace-access/antigravity).

## JetBrains IDEs

We support JetBrains IDEs using
[Gateway](https://www.jetbrains.com/remote-development/gateway/). The following
IDEs are supported for remote development:

- IntelliJ IDEA
- CLion
- GoLand
- PyCharm
- Rider
- RubyMine
- WebStorm
- [JetBrains Fleet](/docs/user-guides/workspace-access/jetbrains/fleet)

Read our [docs on JetBrains](/docs/user-guides/workspace-access/jetbrains) for more information
on connecting your JetBrains IDEs.

## code-server

[code-server](https://github.com/coder/code-server) is our supported method of
running VS Code in the web browser.
Learn more about [what makes code-server different from VS Code web](/docs/user-guides/workspace-access/code-server) or visit the
[documentation for code-server](https://coder.com/docs/code-server/latest).

![code-server in a workspace](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/code-server-ide.png)

## Other Web IDEs

We support a variety of other browser IDEs and tools to interact with your
workspace. Each of these can be configured by your template admin using our
[Web IDE guides](/docs/admin/templates/extending-templates/web-ides).

Supported IDEs:

- VS Code Web
- JupyterLab
- RStudio
- Airflow
- File Browser

Our [Module Registry](https://registry.coder.com/modules) also hosts a variety
of tools for extending the capability of your workspace. If you have a request
for a new IDE or tool, please file an issue in our
[Modules repo](https://github.com/coder/registry/issues).

## Coder Desktop

[Coder Desktop](/docs/user-guides/desktop) is a native application that provides seamless access to your workspaces via a VPN tunnel. With Coder Desktop, you get:

- **Automatic port forwarding**: All workspace ports are available at `workspace-name.coder:PORT` with no manual setup
- **SSH access**: Connect with `ssh workspace-name.coder` using any SSH client
- **File sync**: Bidirectional file synchronization between local and remote directories

Coder Desktop is the recommended way to access workspace services for developers who want a seamless, native experience.

## Ports and Port forwarding

You can manage listening ports on your workspace page through the listening
ports window in the dashboard. These ports are often used to run internal
services or preview environments.

> **Tip**
> For automatic access to all ports without manual configuration, use [Coder Desktop](/docs/user-guides/desktop).

You can also [share ports](/docs/user-guides/workspace-access/port-forwarding#sharing-ports) with other users,
or [port-forward](/docs/user-guides/workspace-access/port-forwarding#the-coder-port-forward-command) through
the CLI with `coder port forward`. Read more in the
[docs on workspace ports](/docs/user-guides/workspace-access/port-forwarding).

![Open Ports window](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/networking/listeningports.png)

## Remote Desktops

Coder also supports connecting with an RDP solution, see our
[RDP guide](/docs/user-guides/workspace-access/remote-desktops) for details.
