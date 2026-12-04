---
title: "AI assistant: ask your tests questions in plain language"
sidebar_label: AI assistant
sidebar_position: 8
description: Connect your AI assistant to UNGUESS and get answers about your tests, bugs and recordings in a chat, then act on them without leaving it.
---

Your test results are in UNGUESS, but your questions come up everywhere: in a meeting, while you write a report, while you plan the next sprint. Connect your AI assistant to UNGUESS and ask about your tests, bugs and recordings in plain language. The answers come from your own data, with links back to the platform.

## What you get

- **Answers without digging.** Ask "What are the five highest-priority bugs in the checkout test?" and get the list, instead of filtering and opening bugs one by one.
- **Evidence from your recordings.** Your assistant searches what testers said across the transcripts and gives you the quote, the tester and a link to the exact moment in the video.
- **Reports in minutes.** Ask for a one-page summary, a comparison between two tests or a draft for your stakeholders, built on your bugs, transcripts and highlights.
- **Act on results from the chat.** When you ask, your assistant can comment on a bug, change its priority or status, add or update a highlight, or rename a project.
- **Your permissions, nothing more.** Your assistant only sees what you can see in UNGUESS, and it cannot delete tests, bugs, videos or highlights.

## When to use it

- Before a meeting, to get a short status of a test or of all the tests in a project.
- When a stakeholder asks "Did anyone struggle with login?" and you want an answer with the video moments to back it up.
- After a test, to group bugs by problem and decide what to fix first.
- When you work in other tools connected to the same assistant, such as your ticketing tool, and want to bring UNGUESS bugs into them.

## Connect your AI assistant

You need an UNGUESS account and an AI assistant that supports custom connectors. In every assistant you use the same address, `https://mcp.unguess.io/mcp`, and you sign in with your usual UNGUESS account.

### Claude

Available on the Free, Pro, Max, Team and Enterprise plans. The Free plan allows one custom connector.

On a Free, Pro or Max plan:

1. Open **Customize** → **Connectors**.
2. Click **+ Add**, then **Add custom connector**.
3. Enter the name "UNGUESS" and the URL `https://mcp.unguess.io/mcp`, then click **Continue**.
4. Under **OAuth client**, choose **Register automatically**, then click **Add**.
5. Click **Connect** next to UNGUESS and sign in with your UNGUESS account.

On a Team or Enterprise plan, an Owner first adds UNGUESS in **Organization settings** → **Connectors**, using the same name and URL. Then each member opens **Customize** → **Connectors**, clicks **Connect** next to UNGUESS and signs in.

Claude asks before it uses UNGUESS. You can allow it once, always allow it or deny it.

### ChatGPT

Available on the Business, Enterprise and Edu plans, on ChatGPT web. An admin or owner sets up the app once:

1. Go to **Workspace settings** → **Apps** → **Create**.
2. Enter the name "UNGUESS" and the URL `https://mcp.unguess.io/mcp`, and choose OAuth as authentication.
3. Sign in with your UNGUESS account to test the app, then click **Publish**.

Each member then opens **Apps** in ChatGPT, searches for UNGUESS, clicks **Connect** and signs in. In a chat, choose UNGUESS from the tools menu or name it in your question.

### Microsoft Copilot

In Copilot, you add UNGUESS as a tool to an agent in Copilot Studio. Everyone who uses that agent signs in with their own UNGUESS account.

1. In Copilot Studio, open the **Tools** page of your agent.
2. Select **Add a tool** → **New tool** → **Model Context Protocol**.
3. Enter the name "UNGUESS", a short description such as "Tests, bugs and video transcripts from UNGUESS", and the URL `https://mcp.unguess.io/mcp`.
4. Choose **OAuth 2.0** as authentication and **Dynamic discovery** as type, then select **Create**.
5. Select **Create a new connection**, sign in with your UNGUESS account, then select **Add to agent**.

:::note Menus can change

The menus of these AI assistants change often. If what you see is different from these steps, follow the full guide [Connect your AI assistant to UNGUESS](../integrations/connect-your-ai-assistant.md), which links to each assistant's own help.

:::

## Try it in 5 minutes

1. Connect your AI assistant as explained in [Connect your AI assistant](#connect-your-ai-assistant).
2. Start a new chat and ask for an overview: "Which UNGUESS tests did we run in the last three months?"
3. Pick one test and ask about its problems: "What are the five highest-priority bugs in [test name]? Group them by use case."
4. Ask for evidence from the recordings: "Find what testers said about [topic] in [test name], with links to the moments in the videos."
5. Open one of the links in the answer to check the moment in UNGUESS.

:::tip Use the names you see in UNGUESS

Write the test or project name as it appears in UNGUESS and mention UNGUESS in your question, so your assistant knows where to look. If a test is missing, add the project name or a date range.

:::

## Use cases and prompts to start from

Copy a prompt, replace the parts in square brackets with your own test, project or topic, and adapt it to your needs.

| Use case | Prompt |
| --- | --- |
| Overview of your recent tests | "List the UNGUESS tests we ran in the last three months, with dates, type and project, newest first." |
| Status of a project before a meeting | "Give me a short status of each test in the UNGUESS project [project name]: dates, number of bugs by severity and the three most important problems." |
| What to fix first | "In the UNGUESS test [test name], group the bugs by problem, sort the groups by severity and priority, and suggest what to fix first. Include the bug IDs." |
| Bugs on one device or platform | "Which bugs in the UNGUESS test [test name] only occur on [Android / iOS / desktop]? Show title, severity, device and bug ID in a table." |
| Problems seen by many testers | "Which bugs in the UNGUESS test [test name] have duplicates? Sort them by number of duplicates." |
| Compare two tests | "Compare the bugs of the UNGUESS tests [test A] and [test B]: what got better, what got worse, and what is still open." |
| Evidence for a stakeholder | "Find what testers said about [topic] in the UNGUESS test [test name]. Give me up to five quotes with the tester, the timestamp and the link to the moment in the video." |
| Summary of a session | "Summarize the recording of [tester] in the UNGUESS test [test name] in five points, with a quote for each point." |
| Where users struggled | "Based on the transcripts of the UNGUESS test [test name], which use cases confused testers the most? Explain why, with quotes and links to the videos." |
| Highlights already marked | "List the highlights of the UNGUESS test [test name] grouped by theme, with how many there are for each theme." |
| One-page report | "Write a one-page report for my management on the UNGUESS test [test name]: goal, three key findings with evidence, top bugs and recommended next steps." |
| Triage bugs | "In the UNGUESS test [test name], set the priority of all critical bugs to high. Show me the list before you change anything." |
| Ask a colleague to retest | "Comment on bug [bug ID] in UNGUESS and ask [name] to retest it on [device]. Show me the comment before you post it." |
| Mark a key moment | "In the UNGUESS test [test name], create a highlight for the moment where [tester] talks about [topic], with the quote and the theme [theme]." |
| Bring bugs into your ticketing tool | "For each critical bug in the UNGUESS test [test name], create a ticket in [your tool] with the steps to reproduce and the device, then add the ticket link as a comment on the bug in UNGUESS." |

The last prompt only works if your AI assistant is also connected to your ticketing tool. Reports and tables depend on what your AI assistant can create.

## How to tell it's working

- You answer a stakeholder's question about a test in a chat, without opening the platform first.
- The quotes in the answers lead you to the right moment in the video when you click them.
- You prepare a test summary or a list of what to fix first in a few minutes, and only check the key points in UNGUESS.
- Your team triages bugs (priority, status, comments) from the same chat where they discuss them.

## Next steps

- [Connect your AI assistant to UNGUESS](../integrations/connect-your-ai-assistant.md): setup, the full list of what your assistant can read and change, more example questions and troubleshooting.
- [Bugs](./bugs.md): how to prioritize and share bugs in the platform.
- [Videos and highlights](./video-observations.md): how to work with transcripts and highlights.

If you have questions about connecting your assistant or about which data it can use, contact your CSM.
