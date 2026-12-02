# Get started

This page shows the first steps in Zerodot: install, make an account, and run your first workflow.

## Install

Choose one way:

- To try Zerodot on your computer, use Docker Compose. See [Quick start](./README.md).
- To run Zerodot on a server with a domain and HTTPS, use the install script. See [Install on a server](./install.md).

## Make the first account

1. Open your Zerodot address in a browser.
2. Click **Sign up**. Enter your name, email, and password.

The first user is the instance admin. Sign-up also makes a project that is named `Personal`. You are the owner of it.

When all your people have accounts, open **System > Instance** and turn **Public signup** off. See [Projects and members](./projects-and-members.md).

## Make a project

A project holds workflows, credentials, variables, and data tables. You can use the `Personal` project.

To make another project:

1. Open the **Projects** list in the sidebar.
2. Click **New project**.
3. Enter a **Project name**.
4. Click **Create**.

## Make a workflow

1. Open **Workflows** in the project.
2. Click **New workflow**.
3. Add a trigger node. A workflow must have a trigger before you can activate it.
4. Add more nodes. Click **Add node** and search for the node that you need.
5. Connect the nodes.

To see all editor tools, see [Workflow editor](./workflow-editor.md). For how to use the built-in nodes, see [Use core nodes](./use-core-nodes.md) and [Core nodes reference](./core-nodes.md).

You can also ask an AI agent to build the workflow. See [Build with AI](./build-with-ai.md).

## Test the workflow

1. Click **Execute workflow**.
2. Open the result of each node and look at the data.
3. If a node fails, fix its settings and run it again.

A node that needs a login needs a credential. See [Use credentials](./use-credentials.md).

## Publish and activate

A test run uses the draft. A live run uses a published version.

1. Click **Publish**. This makes the draft the live version.
2. Turn on **Active**. The triggers of the workflow now start runs.

If **Active** does not turn on, you did not add a trigger node, or you did not publish. See [Triggers](./triggers.md).

To see live runs, open **Runs** in the project. See [Runs and insights](./runs-and-insights.md).

## Next steps

- [API keys](./api-keys.md): call Zerodot from other systems.
- [Install node packages](./install-node-packages.md): add more nodes.
- [Configuration](./configuration.md): change the settings of the server.
