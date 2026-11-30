# Add a community registry

A community registry is a `registry.json` file that lists node packages from other authors. An instance admin adds it in Zerodot.

Zerodot does not check registries or the packages in them. A package can steal the credentials and data that your workflows give to its nodes.

## Turn on community packages

Community packages are off by default. Set this variable on web, API, and worker:

```
ZERODOT_COMMUNITY_NODES=true
```

Restart the services. For the variables, see [Configuration](./configuration.md).

If `ZERODOT_NODES_INSTALL=false`, installs are off and this variable has no effect. Packages that are installed stay installed.

## Add a registry

You must be an instance admin.

1. Open **System** > **Nodes**.
2. Go to **Community registries**.
3. Click **Add registry**.
4. Enter the **Registry address**. It must start with `https://`.
5. Read the warning **Anybody can make a registry**.
6. Select the box to accept the risk for this instance.
7. Click **Add registry**.

Zerodot reads the file. If the file is not valid or not reachable, it shows an error. An instance can have 20 registries at most.

The packages of the registry show in the **Community** group. Nothing is installed yet.

## Install a community package

1. Open **System** > **Nodes**.
2. Find the package in the **Community** group.
3. Click **Install**.
4. Read the warning. A package with the **Verified** badge shows **Verified, but not written by zerodot**. The Zerodot team read the source of this version. That makes bad code less likely, but not impossible.
5. Select the box to accept the risk.
6. Type the package name in the field.
7. Click **Install**.

Zerodot installs the version that the registry lists. It installs the package only when the npm checksum matches the registry.

If the registry lists a new version while you read the dialog, the install fails. Check the package again.

## Versions

A package stays on the installed version. A new version in the registry does not install itself.

To change the version:

1. Open **System** > **Nodes**.
2. Open the package.
3. Pick a version.
4. For a community package, read the warning. Then select **I trust the author of this version, and I accept the risk for this instance.**
5. Click **Update** or **Downgrade**.

For more about packages, see [Install node packages](./install-node-packages.md).

## Names that clash

If two registries list the same name, the first registry in the list wins. An official `@zerodot/*` package always wins.

## Remove a registry

Remove a registry from the same list. Its packages no longer show. Packages that you installed from it stay installed. Remove them one by one.

## Audit log

Zerodot records these actions: adding and removing a registry, and installing, updating, and removing a package. See **Recent admin actions** on the **System** page.

## Allow only verified packages

By default, an admin can install any version that a registry lists. To allow only verified versions, set:

```
ZERODOT_UNVERIFIED_NODES=false
```

Zerodot team lists verified versions in `verified.json`. A version is verified only when the name, the version, and the checksum all match. See [Get a package verified](./get-verified.md).

To read the list from another address, set:

```
ZERODOT_VERIFIED_NODES_URL=https://example.com/verified.json
```

If Zerodot cannot read the list, no package counts as verified.

## More

- [Community package limits](./community-package-limits.md)
- [Install node packages](./install-node-packages.md)
- [Node packages](./node-packages.md)
