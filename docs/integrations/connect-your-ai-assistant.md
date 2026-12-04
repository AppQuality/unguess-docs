---
title: Connect your AI assistant to UNGUESS
slug: /connnect-your-ai-assistant
sidebar_label: Connect your AI assistant
sidebar_position: 2
unlisted: false
---

Connect your AI assistant to UNGUESS in a few minutes and ask about your studies, bugs and video transcripts in plain language, and act on the results.

## **What the UNGUESS MCP does**

The Model Context Protocol (MCP) is an open standard that lets AI assistants connect securely to the tools you already use. With the UNGUESS MCP, your AI assistant can read your UNGUESS data and answer questions about it, so you don’t have to export, copy or paste results. When you ask, it can also make changes for you, such as commenting on a bug or creating an observation. Access is limited to what you can see and do in UNGUESS.

## **What you can do**

Your AI assistant chooses and combines these tools on its own; you only ask your question.

| **Tool name** | **What you get** |
| --- | --- |
| List workspaces | The workspaces you can access, including your UNGUESS customer success manager |
| Search campaigns | Studies that match a keyword in their title, optionally within a date range |
| List campaigns | All your studies with dates, status, type and project |
| Get campaign | Full details of one study, including its description |
| List campaign bugs | The bugs of a study, newest first: severity, priority, status, type, use case, device, duplicates and comments |
| Get bug | Everything about one bug: steps to reproduce, expected and actual result, device, comments, and links to screenshots and videos |
| List campaign videos | The video recordings of a study per use case, with length, upload date and device |
| Get video transcript | The transcript of a recording, with speakers and timestamps |
| Search video evidence | Where something was said across the recordings of a workspace, with speaker, tester, timestamp and a link to the moment in the video |
| List video observations | The observations (highlights) of a recording, with title, notes, quotes, timestamps, typology and tags |
| List observation tags | The themes, typologies and extra tags of a study, with how often each is used |
| List users | The people a workspace, project or study is shared with, for example to mention them in a comment |

Your AI assistant can also make these changes in UNGUESS. It only does so when you ask, and only with your permissions.

| **Tool name** | **What it changes** |
| --- | --- |
| Comment on bug | Adds a comment to a bug under your name; people you mention get an email |
| Set bug priority | Sets the priority of a bug, for example high or low |
| Set bug status | Sets the status of a bug, for example to be retested, solved or not a bug |
| Create observation | Adds an observation for a moment in a video, with notes, a quote, a theme, a typology and tags |
| Update observation | Changes the notes, quote, timing, theme, typology or tags of an observation |
| Create theme | Adds a new theme, the title shown for an observation, to a study |
| Create tag | Adds a new extra tag for the observations of a study |
| Update project | Renames a project or changes its description |

## **Example questions**

Use these as a starting point and adapt them to your own studies.

### **Get an overview**

- “Which studies did we run in the last three months?”
- “Give me a short status of all studies in project X.”

### **Bugs and quality**

- “What are the five highest-priority bugs in study X?”
- “Which bugs in study X were reported by several testers?”
- “Which bugs in study X only occur on Android devices?”
- “Group all bugs of study X by problem and suggest what to fix first.”
- “Compare the bugs of study X and study Y. What got better, what got worse?”

### **Research and videos**

- “Summarize what testers said in the videos of study X.”
- “Find what testers said about pricing in study X, with timestamps.”
- “Which use cases in study X confused testers the most, based on the transcripts?”
- “In which sessions did testers struggle with login? Link the moments in the videos.”

### **Act on results**

- “Set the priority of all critical bugs in study X to high.”
- “Comment on bug [ID] and ask [Name] to retest it on Android.”
- “Set bug [ID] to ‘to be retested’.”
- “Create an observation for the moment in video [ID] where the tester talks about the price, with the quote and the theme ‘Pricing’.”
- “Rename project X to ‘Checkout redesign’.”

Your assistant makes these changes only when you ask. Check the text of a comment before it’s posted.

### **Reports, dashboards and slides**

- “Create a one-page report for my management on the main issues in study X.”
- “Build an interactive dashboard of all bugs in project X, with filters for severity, device and use case.”
- “Summarize all studies from this year in two slides: recurring issues, and how the number and severity of bugs changed over time.”
- “Give me high-level feedback on study X, which is still running, and end with topics we could explore in further research.”

Dashboards and slides depend on what your AI assistant can create.

### **Combine UNGUESS with your other tools**

If your AI assistant is also connected to other tools, such as Jira, it can combine them with your UNGUESS data. For example: “For each critical bug in study X, create a Jira ticket with the steps to reproduce and the device.” The ticket is created through your assistant’s own Jira connection, and your assistant can then add the Jira link as a comment on the bug in UNGUESS.

**Tips:** Use the study or project name as it appears in UNGUESS, and mention UNGUESS in your question so your assistant knows where to look. Check important results against the platform before you share them.

## **Requirements**

- An UNGUESS account. The MCP is available to all clients.
- An AI assistant that supports custom MCP connectors:
- **Claude:** Free, Pro, Max, Ultra, Team and Enterprise plans; Free allows one custom connector. On Team or Enterprise, an Owner adds the connector first.
- **ChatGPT:** Business, Enterprise or Edu plan, on ChatGPT web. An admin or owner adds the app first.
- **Microsoft Copilot:** an agent in Copilot Studio with UNGUESS added as a tool.

## **Set up and connect in Claude**

### **Free, Pro or Max plan**

1. Open Customize → Connectors.
2. Click + Add, then Add custom connector.
3. Enter the name “UNGUESS” and the URL https://mcp.unguess.io/mcp, then click Continue.
4. Review the authentication settings. Under OAuth client, choose Register automatically, then click Add.
5. Click Connect next to UNGUESS and sign in with your UNGUESS account.

### **Team or Enterprise plan**

An Owner adds the connector once:

1. Open Organization settings → Connectors and click Add.
2. Hover over Custom and select Web.
3. Enter the name “UNGUESS” and the URL https://mcp.unguess.io/mcp, then click Continue.
4. Review the authentication settings. Under OAuth client, choose Register automatically, then click Add.

Each member then connects with their own account:

1. Open Customize → Connectors.
2. Find UNGUESS, marked “Custom”, and click Connect.
3. Sign in with your UNGUESS account.

**Provider’s guide:** [Claude Help Center](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). If the menus in Claude look different from the steps above, follow this guide.

### **When you start using it**

- Claude asks before it uses a tool: allow once, always allow, or deny. You can change this per tool on the connector page.
- You can switch the connector on or off for a conversation with the + button → Connectors.

## **Connect with ChatGPT**

ChatGPT supports custom MCP connectors as “apps” on its Business, Enterprise and Edu plans, on ChatGPT web.

An admin or owner sets up the app once:

1. Turn on developer mode in Settings → Apps → Advanced settings, or start directly in Workspace settings → Apps → Create.
2. Create the app: enter the name “UNGUESS” and the MCP server URL https://mcp.unguess.io/mcp, and choose OAuth as authentication.
3. Sign in with your UNGUESS account to test it. The app appears as a draft in Workspace settings → Apps → Drafts.
4. Click Publish and review the safety notes. The app now shows in members’ Apps settings, marked “custom”.

Each member then connects:

1. Open Apps in ChatGPT and search for UNGUESS.
2. Click Connect and sign in with your UNGUESS account.
3. Use UNGUESS in a chat by selecting it in the tools menu or naming it in your question.

**Provider’s guide:** [OpenAI Help Center](https://help.openai.com/en/articles/12584461). If the menus in ChatGPT look different from the steps above, follow this guide.

**Good to know:** ChatGPT doesn’t pick up new UNGUESS tools on its own. An admin clicks Refresh in the app’s settings; on Business plans the app may need to be created and published again.

## **Connect with Microsoft Copilot**

Microsoft Copilot uses MCP servers through agents built in Copilot Studio: a maker adds UNGUESS as a tool to an agent, and everyone using that agent signs in with their own UNGUESS account.

1. In Copilot Studio, open the Tools page of your agent.
2. Select Add a tool → New tool → Model Context Protocol.
3. Enter the server name “UNGUESS”, a short description such as “Studies, bugs and video transcripts from UNGUESS”, and the server URL https://mcp.unguess.io/mcp.
4. Choose OAuth 2.0 as authentication and Dynamic discovery as type, then select Create and Next.
5. Select Create a new connection and sign in with your UNGUESS account.
6. Select Add to agent.

**Provider’s guide:** [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent). If the menus in Copilot Studio look different from the steps above, follow this guide.

**Good to know:** the description helps the agent decide when to use UNGUESS, so keep it specific. If your organization has data policies for Power Platform connectors, they also apply to MCP servers, so an admin may need to allow UNGUESS first.

## **Disconnect**

In any AI tool, open its list of connectors, select UNGUESS and disconnect it. Access to your UNGUESS data stops right away. Access also ends when the UNGUESS account is closed or its access is restricted on the platform.

In Claude, for example:

1. Open Customize → Connectors.
2. Select UNGUESS.
3. Click Disconnect.

To remove the connector completely, use the three dots next to it and choose Remove. Owners can remove it for the whole organization in Organization settings → Connectors.

## **Good to know**

- Your AI assistant only sees what you can see in UNGUESS, with the same permissions.
- Answers can include testers’ first names with the first letter of their surname, tester IDs, your customer success manager’s name and email, and anything in transcripts that isn’t redacted.
- Your AI assistant only makes changes in UNGUESS when you ask, and only the ones listed under “What you can do”. It can’t delete studies, bugs, videos or observations. When it opens a bug, the bug is marked as read.
- Comments are posted under your name, and observations look like the ones you create in the platform. People you mention in a comment get an email.
- Links to screenshots and videos in bug details expire after 20 minutes. Ask your assistant to open the bug again for a fresh link.
- Video files themselves aren’t available, only their details and transcripts.
- Insights, reports and use case descriptions aren’t available yet.

## **Coming next**

AI assistants can now read your studies, bugs, video transcripts and observations, and make the changes listed under “What you can do”. We’ll add further tools and capabilities step by step and announce each addition. If new tools don’t show up after an update, ask your AI assistant to refresh the UNGUESS tool list; if that doesn’t work, reconnect UNGUESS.

## **Troubleshooting**

| **You see** | **What to do** |
| --- | --- |
| “A connector with this URL already exists in your organization” | Your Owner has already added UNGUESS. Connect from the connectors list instead. |
| A study you expect is missing | Add the project name or a date range to your question. |
| A screenshot or video link doesn’t open | The link has expired. Ask your assistant to open the bug again. |
| New tools don’t show up after an update | Ask your assistant to refresh the UNGUESS tool list. If that doesn’t work, disconnect and connect UNGUESS again. |

## **Questions**

Please contact your UNGUESS customer success manager.
