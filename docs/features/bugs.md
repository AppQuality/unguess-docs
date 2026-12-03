---
title: "Bugs: find, prioritize and share what to fix"
sidebar_label: Bugs
sidebar_position: 3
description: Review the bugs found in your functional tests, filter what matters, set status and priority, discuss with your team and share a bug with a public link.
---

A functional test can return dozens of bugs found on many devices. You need to know quickly which ones are serious, which ones are already known, and who on your team handles them. UNGUESS collects every bug in one list, groups duplicates under one unique bug, and gives you the tools to triage and track them without leaving the platform.

![The Bug list of a test, grouped by use case, with severity, priority, status and duplicates for each bug](/img/uploads/features/bugs/en-overview.png)

## What you get

- **A clear list, without noise.** Bugs that reproduce the same problem on other devices are grouped under one unique bug. With **Unique only** you see each problem once, and the **Duplicates** column tells you how many times it was reported.
- **Find what matters in seconds.** Search by keyword, filter by severity, priority, status, use case, device, OS, typology or tag, and group the list **By Use Case**, **By Status** or as a **Single list**.
- **Your own workflow.** Set the **Status** and **Priority** of each bug, add **Tags**, and create your own statuses with **Create or edit status**.
- **Every detail in one page.** Each bug shows the steps to reproduce, the expected and actual result, the device and OS, the attached images and videos, and the related bugs found on other devices.
- **Easy to share.** Comment with your team and the UNGUESS team, mention colleagues with @, send a public link to someone without an UNGUESS account, or download a report of all the bugs.

## When to use it

- **During the test**, to see new bugs as they arrive and check the most serious ones first.
- **Before a release**, to decide what blocks the release and what can wait.
- **When you hand the bugs to developers**, to give them a link with all the details, or a report to import into their own process.
- **After a fix**, to keep the status of each bug up to date and see what is still open.

## Try it in 5 minutes

1. From the dashboard, open a functional test. The **Overview** tab shows the progress of the test, the number of unique bugs and the critical ones.

   ![The Overview tab of a functional test, with Status, Unique bugs and Critical bugs](/img/uploads/features/bugs/en-dashboard.png)

2. Open the **Bug list** tab. Leave **Unique only** selected and choose **By highest severity** to see the most serious problems first. Use **Severity** or **All filters** to narrow the list.
3. Click a bug to open its preview next to the list. To see the full page, click the open icon (**Open bug**).
4. In **Manage this bug in an easy way**, set the **Status** and the **Priority**, and add a tag such as the release name in **Tags**.

   ![A bug page with the description on the left and Status, Priority, Tags and comments on the right](/img/uploads/features/bugs/en-bug-detail.png)

5. Write a comment in the comments box. Use @ to mention a colleague, then click **Send**.
6. To share the bug with someone outside UNGUESS, open the **…** menu at the top of the bug page and choose **Share Public Link**.

:::tip Share a bug outside your team

The public link opens the bug without an UNGUESS login and stays available for 50 days. To share all the bugs at once, use **Download report** in the menu of the test.

:::

## How to tell it's working

- You can name the 3 most serious problems of the test without reading every bug.
- Every unique bug has a status and a priority that your team agrees on.
- Developers receive a link or a report with everything they need, and they ask you fewer questions about how to reproduce a bug.
- The discussion about a bug happens in its comments, not in scattered emails and chats.

## Next steps

- Read [Bug types](../getting-started/bug-types.md) to understand the typologies you see in the list.
- Invite your colleagues so they can comment and follow the test: see [Workspace collaboration](./workspace-collaboration.md).
- Ask questions about your bugs in plain language: [Connect your AI assistant to UNGUESS](../89ec73eb10da.md).
- Want to send bugs to the tools your team already uses? Open **Integrate with other tools** in the menu of the test, or talk to your CSM.
