# Install node packages

Zerodot comes with the core nodes. Other nodes are packages. Install a package when you need its nodes.

Only an instance admin can install packages in the app. See [Configuration](./configuration.md) for the instance admin rule.

## Install a package in the app

1. Open **System**.
2. Click **Nodes**.
3. Find the package. Use **Search packages** or the filter.
4. Click **Install**.

Zerodot picks the newest version that works with your Zerodot. Web, API, and worker load it with no restart.

You can also start from the editor. A node that is not installed shows under **Not installed** in the Add node list. If you are not an instance admin, ask one to install it.

## Change the version

1. Open **System** > **Nodes**.
2. Open the package.
3. Pick another version. It can be newer or older.
4. Click **Update** or **Downgrade**.

If the new version does not load, the old version comes back.

## Remove a package

1. Open **System** > **Nodes**.
2. Open the package.
3. Click **Remove**.

## Install at start

To install packages when Zerodot starts, set `ZERODOT_NODE_PACKAGES`. Use a comma-separated list. This is useful for Docker and GitOps.

```sh
ZERODOT_NODE_PACKAGES=@zerodot/redis,@zerodot/github
```

`ZERODOT_NODE_PACKAGES` can list any npm package. The operator who sets it accepts the risk.

## Turn off install in the app

Set `ZERODOT_NODES_INSTALL=false`. Then the app cannot install or remove packages.

## Official packages

Official packages are `@zerodot/*` on npm. They run inside Zerodot.

- `@zerodot/redis`
- `@zerodot/mysql`
- `@zerodot/postgres`
- `@zerodot/mongodb`
- `@zerodot/email` (send and IMAP trigger)
- `@zerodot/ssh` (SSH, FTP, SFTP)
- `@zerodot/s3`
- `@zerodot/edit-image`
- `@zerodot/mcp`
- `@zerodot/telegram`
- `@zerodot/github`
- `@zerodot/ai-agent` (needs Zerodot 0.2.9 or later)

The source and the docs of each package are in the [nodes repository](https://github.com/zerodot-io/nodes).

## Community packages

Community packages come from community registries. Other people write them.

Community registries and community installs are off by default. The operator turns them on with `ZERODOT_COMMUNITY_NODES=true`.

A community package can be a risk:

- Zerodot does not check its code, unless the package shows **Verified**.
- It runs as soon as you install it. This is true also when no workflow uses its nodes.
- It gets the credentials and the data of its nodes.
- It can use the internet. It cannot reach private network addresses, unless the operator lists them in `ZERODOT_COMMUNITY_NODES_ALLOW_HOSTS`.
- It cannot read `ZERODOT_SECRET_KEY` or other secrets of Zerodot.

Install a community package only if you trust its authors.

To install only packages that the Zerodot team reviewed, set `ZERODOT_UNVERIFIED_NODES=false`.

To let an AI Agent use community nodes as tools, set `ZERODOT_COMMUNITY_NODES_AS_TOOLS=true`. A model then picks the values of these nodes.

## More detail

See [Node packages](./node-packages.md) for the node contract, registries, checksums, and limits.
