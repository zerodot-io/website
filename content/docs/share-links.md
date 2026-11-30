# Share links

A share link gives other people a copy of a workflow draft at a public URL. They import the copy into their own Zerodot.

## What a link holds

- A copy of the saved draft, made when you create the link.
- No variable values.
- No credential data.

A person with the link can see the steps and their settings. The person can import them.

A workflow can have many links. Each link has its own URL, label, password setting, and single-use setting. For example, make one link for each buyer.

## Create a link

1. Open the workflow list, or open a workflow in the editor.
2. Open the menu of the workflow. Select **Share**.
3. Under **New link**, type a **Label**. This field is optional. Use it for a name, for example the name of the buyer.
4. In **Access**, select **Anyone with the link** or **Password protected**.
5. For **Password protected**, type a **Password**. It must have at least 8 characters.
6. To limit the link to one import, turn on **One import only**.
7. Select **Create link**.

Zerodot saves the canvas first. Then it makes the copy and copies the URL to your clipboard.

Any member of the project can create and manage links.

## The link list

The dialog lists the links of the workflow. Each row shows:

- The label. A link with no label shows as `Link` and a number.
- The access type, **One import** if set, and the age of the copy (**Copy from** a time **ago**).
- For a used single-use link, **Used** a time **ago**.

Select **Copy** to copy the URL of a link.

## Update the copy

A copy does not change when you change the workflow. To put the current draft in a link:

1. Open the menu at the end of the link row.
2. Select **Update copy**.

The URL stays the same. A used single-use link stays used. Make a new link for it.

## Delete a link

1. Open the menu at the end of the link row.
2. Select **Delete link**.

The link stops working at once. People who already imported the workflow keep their copy.

## Import a link

The receiver uses any Zerodot instance.

1. Open **Workflows**. Select **Import**.
2. Paste the link in **Link**.
3. If the link has a password, type it when Zerodot asks.
4. Select **Import**.

The import makes a new draft. If the workflow uses nodes that the receiver did not install, Zerodot offers to install their packages first. See [Install node packages](./install-node-packages.md).

The receiver must set the variables and credentials again. See [Variables](./variables.md) and [Use credentials](./use-credentials.md).

## Single-use links

A single-use link works for one import. Zerodot marks it as used when the import reads it. The row then shows when it was used.

A browser or a chat preview cannot open a single-use link. Paste it in **Workflows** > **Import**.

## Passwords

- A wrong password does not open the link.
- A link accepts 10 wrong passwords in 5 minutes. After that, it refuses all tries for the rest of the window.

## Use with AI

The MCP server has these tools:

- `list_workflow_shares`
- `create_workflow_share`
- `update_workflow_share`

See [Build with AI](./build-with-ai.md).

## Share links in the API

The API has routes to list, create, change, and delete links. See [API](./api.md).
