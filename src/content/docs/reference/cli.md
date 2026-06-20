---
title: "Command Line"
description: "Learn how to use Coder CLI"
group: "Reference"
order: 282
---

## Usage

```console
coder [global-flags] <subcommand>
```

## Description

```console
Coder — A tool for provisioning self-hosted development environments with Terraform.
  - Start a Coder server:

     $ coder server

  - Get started by creating a template from an example:

     $ coder templates init
```

## Subcommands

| Name                                                         | Purpose                                                                                                                      |
|--------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------|
| [<code>completion</code>](/docs/reference/cli/completion)                   | Install or update shell completion scripts for the detected or chosen shell.                                                 |
| [<code>dotfiles</code>](/docs/reference/cli/dotfiles)                       | Personalize your workspace by applying a canonical dotfiles repository                                                       |
| [<code>external-auth</code>](/docs/reference/cli/external-auth)             | Manage external authentication                                                                                               |
| [<code>login</code>](/docs/reference/cli/login)                             | Authenticate with Coder deployment                                                                                           |
| [<code>logout</code>](/docs/reference/cli/logout)                           | Unauthenticate your local session                                                                                            |
| [<code>netcheck</code>](/docs/reference/cli/netcheck)                       | Print network debug information for DERP and STUN                                                                            |
| [<code>notifications</code>](/docs/reference/cli/notifications)             | Manage Coder notifications                                                                                                   |
| [<code>organizations</code>](/docs/reference/cli/organizations)             | Organization related commands                                                                                                |
| [<code>port-forward</code>](/docs/reference/cli/port-forward)               | Forward ports from a workspace to the local machine. For reverse port forwarding, use "coder ssh -R".                        |
| [<code>publickey</code>](/docs/reference/cli/publickey)                     | Output your Coder public key used for Git operations                                                                         |
| [<code>reset-password</code>](/docs/reference/cli/reset-password)           | Directly connect to the database to reset a user's password                                                                  |
| [<code>secret</code>](/docs/reference/cli/secret)                           | Manage secrets                                                                                                               |
| [<code>state</code>](/docs/reference/cli/state)                             | Manually manage Terraform state to fix broken workspaces                                                                     |
| [<code>task</code>](/docs/reference/cli/task)                               | Manage tasks                                                                                                                 |
| [<code>templates</code>](/docs/reference/cli/templates)                     | Manage templates                                                                                                             |
| [<code>tokens</code>](/docs/reference/cli/tokens)                           | Manage personal access tokens                                                                                                |
| [<code>users</code>](/docs/reference/cli/users)                             | Manage users                                                                                                                 |
| [<code>version</code>](/docs/reference/cli/version)                         | Show coder version                                                                                                           |
| [<code>autoupdate</code>](/docs/reference/cli/autoupdate)                   | Toggle auto-update policy for a workspace                                                                                    |
| [<code>config-ssh</code>](/docs/reference/cli/config-ssh)                   | Add an SSH Host entry for your workspaces "ssh workspace.coder"                                                              |
| [<code>create</code>](/docs/reference/cli/create)                           | Create a workspace                                                                                                           |
| [<code>delete</code>](/docs/reference/cli/delete)                           | Delete a workspace                                                                                                           |
| [<code>favorite</code>](/docs/reference/cli/favorite)                       | Add a workspace to your favorites                                                                                            |
| [<code>list</code>](/docs/reference/cli/list)                               | List workspaces                                                                                                              |
| [<code>logs</code>](/docs/reference/cli/logs)                               | View logs for a workspace                                                                                                    |
| [<code>open</code>](/docs/reference/cli/open)                               | Open a workspace                                                                                                             |
| [<code>ping</code>](/docs/reference/cli/ping)                               | Ping a workspace                                                                                                             |
| [<code>rename</code>](/docs/reference/cli/rename)                           | Rename a workspace                                                                                                           |
| [<code>restart</code>](/docs/reference/cli/restart)                         | Restart a workspace                                                                                                          |
| [<code>schedule</code>](/docs/reference/cli/schedule)                       | Schedule automated start and stop times for workspaces                                                                       |
| [<code>show</code>](/docs/reference/cli/show)                               | Display details of a workspace's resources and agents                                                                        |
| [<code>speedtest</code>](/docs/reference/cli/speedtest)                     | Run upload and download tests from your machine to a workspace                                                               |
| [<code>ssh</code>](/docs/reference/cli/ssh)                                 | Start a shell into a workspace or run a command                                                                              |
| [<code>start</code>](/docs/reference/cli/start)                             | Start a workspace                                                                                                            |
| [<code>stat</code>](/docs/reference/cli/stat)                               | Show resource usage for the current workspace.                                                                               |
| [<code>stop</code>](/docs/reference/cli/stop)                               | Stop a workspace                                                                                                             |
| [<code>unfavorite</code>](/docs/reference/cli/unfavorite)                   | Remove a workspace from your favorites                                                                                       |
| [<code>update</code>](/docs/reference/cli/update)                           | Will update and start a given workspace if it is out of date. If the workspace is already running, it will be stopped first. |
| [<code>whoami</code>](/docs/reference/cli/whoami)                           | Fetch authenticated user info for Coder deployment                                                                           |
| [<code>support</code>](/docs/reference/cli/support)                         | Commands for troubleshooting issues with a Coder deployment.                                                                 |
| [<code>server</code>](/docs/reference/cli/server)                           | Start a Coder server                                                                                                         |
| [<code>provisioner</code>](/docs/reference/cli/provisioner)                 | View and manage provisioner daemons and jobs                                                                                 |
| [<code>boundary</code>](/docs/reference/cli/boundary)                       | Network isolation tool for monitoring and restricting HTTP/HTTPS requests                                                    |
| [<code>features</code>](/docs/reference/cli/features)                       | List Enterprise features                                                                                                     |
| [<code>licenses</code>](/docs/reference/cli/licenses)                       | Add, delete, and list licenses                                                                                               |
| [<code>groups</code>](/docs/reference/cli/groups)                           | Manage groups                                                                                                                |
| [<code>prebuilds</code>](/docs/reference/cli/prebuilds)                     | Manage Coder prebuilds                                                                                                       |
| [<code>external-workspaces</code>](/docs/reference/cli/external-workspaces) | Create or manage external workspaces                                                                                         |
| [<code>aibridge</code>](/docs/reference/cli/aibridge)                       | Manage AI Bridge.                                                                                                            |

## Options

### --url

|             |                         |
|-------------|-------------------------|
| Type        | <code>url</code>        |
| Environment | <code>$CODER_URL</code> |

URL to a deployment.

### --debug-options

|      |                   |
|------|-------------------|
| Type | <code>bool</code> |

Print all options, how they're set, then exit.

### --token

|             |                                   |
|-------------|-----------------------------------|
| Type        | <code>string</code>               |
| Environment | <code>$CODER_SESSION_TOKEN</code> |

Specify an authentication token. For security reasons setting CODER_SESSION_TOKEN is preferred.

### --no-version-warning

|             |                                        |
|-------------|----------------------------------------|
| Type        | <code>bool</code>                      |
| Environment | <code>$CODER_NO_VERSION_WARNING</code> |

Suppress warning when client and server versions do not match.

### --no-feature-warning

|             |                                        |
|-------------|----------------------------------------|
| Type        | <code>bool</code>                      |
| Environment | <code>$CODER_NO_FEATURE_WARNING</code> |

Suppress warnings about unlicensed features.

### --header

|             |                            |
|-------------|----------------------------|
| Type        | <code>string-array</code>  |
| Environment | <code>$CODER_HEADER</code> |

Additional HTTP headers added to all requests. Provide as key=value. Can be specified multiple times.

### --header-command

|             |                                    |
|-------------|------------------------------------|
| Type        | <code>string</code>                |
| Environment | <code>$CODER_HEADER_COMMAND</code> |

An external command that outputs additional HTTP headers added to all requests. The command must output each header as `key=value` on its own line.

### --force-tty

|             |                               |
|-------------|-------------------------------|
| Type        | <code>bool</code>             |
| Environment | <code>$CODER_FORCE_TTY</code> |

Force the use of a TTY.

### -v, --verbose

|             |                             |
|-------------|-----------------------------|
| Type        | <code>bool</code>           |
| Environment | <code>$CODER_VERBOSE</code> |

Enable verbose output.

### --disable-direct-connections

|             |                                                |
|-------------|------------------------------------------------|
| Type        | <code>bool</code>                              |
| Environment | <code>$CODER_DISABLE_DIRECT_CONNECTIONS</code> |

Disable direct (P2P) connections to workspaces.

### --disable-network-telemetry

|             |                                               |
|-------------|-----------------------------------------------|
| Type        | <code>bool</code>                             |
| Environment | <code>$CODER_DISABLE_NETWORK_TELEMETRY</code> |

Disable network telemetry. Network telemetry is collected when connecting to workspaces using the CLI, and is forwarded to the server. If telemetry is also enabled on the server, it may be sent to Coder. Network telemetry is used to measure network quality and detect regressions.

### --client-tls-ca-file

|             |                                        |
|-------------|----------------------------------------|
| Type        | <code>string</code>                    |
| Environment | <code>$CODER_CLIENT_TLS_CA_FILE</code> |

Path to a CA certificate file to trust for API and DERP connections.

### --client-tls-cert-file

|             |                                          |
|-------------|------------------------------------------|
| Type        | <code>string</code>                      |
| Environment | <code>$CODER_CLIENT_TLS_CERT_FILE</code> |

Path to a client certificate file for mTLS authentication with API and DERP. Requires --client-tls-key-file.

### --client-tls-key-file

|             |                                         |
|-------------|-----------------------------------------|
| Type        | <code>string</code>                     |
| Environment | <code>$CODER_CLIENT_TLS_KEY_FILE</code> |

Path to a client private key file for mTLS authentication with API and DERP. Requires --client-tls-cert-file.

### --use-keyring

|             |                                 |
|-------------|---------------------------------|
| Type        | <code>bool</code>               |
| Environment | <code>$CODER_USE_KEYRING</code> |
| Default     | <code>true</code>               |

Store and retrieve session tokens using the operating system keyring. This flag is ignored and file-based storage is used when --global-config is set or keyring usage is not supported on the current platform. Set to false to force file-based storage on supported platforms.

### --global-config

|             |                                |
|-------------|--------------------------------|
| Type        | <code>string</code>            |
| Environment | <code>$CODER_CONFIG_DIR</code> |
| Default     | <code>~/.config/coderv2</code> |

Path to the global `coder` config directory.
