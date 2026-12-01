# Projects and members

A project holds workflows, credentials, variables, and data tables. Each project has its own members.

## Projects

When a person signs up, Zerodot makes a project that is named `Personal`. The person is the owner. A person that joins with an invite gets no `Personal` project.

To make a project, open the **Projects** list in the sidebar and click **New project**. Then enter a **Project name** and click **Create**.

## Roles

| Role     | What the person can do                                                            |
| -------- | --------------------------------------------------------------------------------- |
| **Owner** | Everything an admin can do. Also give the owner role, and change or remove an owner. |
| **Admin** | Invite members. Cancel invites. Change roles. Remove members. Manage API keys and project settings. |
| **Member** | Use the project. Leave the project.                                               |

Only an owner or an admin can invite. Only an owner can invite an owner, give the owner role, or change or remove an owner. An admin cannot change an owner.

A project must have an owner. The last owner cannot be removed, get a lower role, or leave. Make another member an owner first.

## Invite a person

An invite is for one project only. The invite gives one of the roles above.

1. Open **Project settings**.
2. Find the **Members** section.
3. Enter the email address of the person in **Invite by email**.
4. Choose a **Role**.
5. Click **Make invite link**.
6. Copy the link and send it to the person.

Zerodot sends no email. The invite link has the form `/invite/<id>`. The id is a secret. Only owners and admins see invite links.

The invite works for 7 days. The person must sign in with the email address that you entered.

### Manage open invites

Open invites show under **Pending invites**. For each invite you can:

- Click **Copy link**.
- Click **Resend**. This cancels the old invite and makes a new link with a new expiry date.
- Click **Cancel**.

A new invite to the same email address also cancels the open invite.

### What the invited person sees

The person opens the link. The page shows one of these states:

| State           | What the page shows                                                |
| --------------- | ------------------------------------------------------------------ |
| Signed out      | Sign in, or sign up with the invited email address.                |
| Other account   | The invite is for a different email address. Sign in with the other account. |
| Valid           | **Accept** and **Decline**.                                        |
| Used            | The invite was accepted already.                                   |
| Cancelled       | An owner or an admin cancelled the invite.                         |
| Declined        | The person declined the invite.                                    |
| Expired         | The invite is older than 7 days. Ask for a new link.               |
| Not found       | The link is not correct.                                           |

After **Accept**, the person opens the project.

## Change a role, remove a member, or leave

In the **Members** section, an owner or an admin can change the role of a member or click **Remove**. A member can click **Leave** on their own row.

## Public sign-up

An instance admin can turn off **Public signup** in **System > Instance**. When it is off, only invited people and the emails in `ZERODOT_ADMIN_EMAILS` can create an account. To lock it off, set this variable in `.env`:

```
ZERODOT_SIGNUP_DISABLED=true
```

When sign-up is off, a person with an open invite can still sign up with the invited email address.

## Passkeys

A signed-in user can add a passkey and use it to sign in. See [Settings](./settings.md).
