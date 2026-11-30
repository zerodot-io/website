# Settings

Zerodot has project settings, account settings, a language setting, and an About dialog.

## Project settings

Open **Project settings** from the sidebar. An owner or an admin of the project can change them. A member can read them. The page shows **Only an owner or an admin can change this.** to a member.

### Keep production runs (days)

A daily job deletes finished production runs that are older than this number. Test runs, insight rollups, and data tables follow other rules.

- Type a whole number from 1 to 3650.
- Leave the field empty to use the server default.

Select **Save**. For the server default and the other retention rules, see [Operations](./operations.md).

### Time zone

Schedule triggers use this time zone. A workflow or a Schedule node can use its own. The default is UTC. See [Triggers](./triggers.md).

### AI providers

Add API keys for **Build with AI** chat in this project. The keys are encrypted. A project key overrides the instance default for the same provider. Only owners and admins see this section.

For each provider you can set:

- **API key**
- **Base URL** (optional)
- **Display label**
- **Models**

See [Build with AI](./build-with-ai.md).

### Members

The page also shows the project members. See [Projects and members](./projects-and-members.md).

## Account settings

Account settings are on the **System** page, in the **Auth** tab. Only an instance admin can open **System**. For any other user, the page does not exist. A user who is not an instance admin has no account page in the app. See [Configuration](./configuration.md).

The **Auth** tab has three sections.

### Login

Change your name and your email. Select **Save**.

### Password

1. Type your **Current password**.
2. Type a **New password**. It needs at least 8 characters.
3. Select **Change password**.

Zerodot signs out your other sessions.

### Passkeys

A passkey lets you sign in with your device. You do not type a password.

To add a passkey:

1. Select **Add passkey**.
2. Follow the prompt of your browser or device.

To remove a passkey, select **Remove passkey** next to it. The list shows the name and the date added. You cannot rename a passkey in the app.

To sign in with a passkey, select **Sign in with passkey** on the sign-in page.

## Language

Zerodot has these languages:

- English
- Español
- Deutsch
- Français
- हिन्दी
- Português (Brasil)
- தமிழ்

To change the language, open the **Account** menu in the sidebar. Select **Language**, then a language. On a small screen, use the **Language** field in the menu. Zerodot saves your choice and reloads the page. The sign-in pages have a language button in the top corner.

## About

Select the Zerodot logo at the top of the sidebar, or **About zerodot** on a small screen. The dialog shows:

- **Version**
- **License** (AGPL-3.0-only)
- **Project** (the name of the current project)

When a newer version exists, the dialog shows **Update available** with a link to the release on GitHub.

## Send feedback

The **Account** menu has **Send feedback**. It opens a widget that sends a feature request to the Zerodot board on FeedbackJar. The widget sends your name, your email, your role, the Zerodot version, and the system of the server. It sends no workflow data and no credentials.

An instance admin can turn the widget off. Then the menu item does not show. See [Configuration](./configuration.md).
