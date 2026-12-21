---
title: 'Integrations: send your bugs to Jira, Azure DevOps or a file'
sidebar_label: Integrations
sidebar_position: 9
description: Connect your Jira or Azure DevOps account once, choose which fields to fill, and send the bugs of a test to your team's tracker in a few clicks, or download them as a file.
---

Bugs found in a test are useful only when the developers see them where they work. With Integrations you send them straight to your team's tracker, with the fields you choose already filled in, instead of copying them one by one.

![The Integrations tab of a test, where you pick Jira, Azure DevOps or CSV / XML](/img/uploads/features/integrations/en-overview.png)

:::note Availability

Integrations is available for tests that return bugs. If you don't see the **Integrations** tab in your tests, talk to your CSM.

:::

## What you get

- **Bugs in your tracker, not in a spreadsheet.** Send the bugs of a test to **Jira** or **Azure DevOps** and each one becomes an issue. Each bug keeps the link to its issue.
- **Issues written the way your team likes.** Choose project and issue type, then decide what goes in each field with text, fixed values or bug data (title, steps to reproduce, severity, device, tags, media links and more). A **Preview** shows how an issue will look before you send anything.
- **No account? Download a file.** **CSV / XML** is always available: download the bugs as a file to import into any bug tracker.
- **Set it up once.** Connect your account once for the whole workspace, share the connection with colleagues, and copy the setup of a previous test to the next one.
- **Control over what is sent.** Select the bugs one by one, or filter to **Only not exported**, **Only unique (no duplicates)** and **Only approved**. Bugs already sent are not sent twice, unless you choose to update them.

## When to use it

- **After triage**, to move the bugs your team agreed to fix into the sprint backlog.
- **At each new test**, to send new bugs with the same setup, without rebuilding it.
- **For teams without a supported tracker**, to get a file with all the bugs and import it where you prefer.

## Try it in 5 minutes

1. From the dashboard, open a test with bugs and click the **Integrations** tab.
2. Under **Start from scratch**, choose the tool in **Bugs**: **Jira**, **Azure DevOps** or **CSV / XML**. If you already set up a similar test, use **Copy from a previous campaign** instead and review the setup before saving.
3. Follow the setup steps: **Account** (connect your Jira or Azure DevOps account with **Connect**, or pick one already connected), **Destination** (project and issue type) and **Fields**.
4. In **Fields**, fill what the destination requires (the page tells you how many **required fields** are still missing), add other fields with **Add a field**, and check the result with **Preview**. Then click **Save**.
5. Back in the **Integrations** tab, select the bugs you want to send. Use the search box and the filters to find them.
6. Click **Export … to Jira** (or **Azure DevOps**), or **Download … bugs** for a file. The **Export history** lists who sent what and when, with a link to each issue.

:::tip Reconnect when asked

If an account's authorization expires, the tab shows **Needs reconnection**. Click **Reconnect** and you can export again. Bugs already sent stay in your tracker.

:::

## How to tell it's working

- The bugs you decided to fix appear in your tracker with all the information developers need.
- Developers open an issue and don't have to ask how to reproduce the bug.
- You can tell at a glance which bugs were already sent: the list shows them and the **Export history** says who sent them.
- Setting up the next test takes a minute, thanks to **Copy from a previous campaign**.

## Next steps

- Triage your bugs before sending them: [Bugs](./bugs.md).
- Invite colleagues to your workspace: [Workspace collaboration](./workspace-collaboration.md).
- Need another tool or a hand with the setup? Talk to your CSM.
