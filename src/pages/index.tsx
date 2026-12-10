import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './index.module.css';

type Card = {to: string; title: string; text: string};

const groups: {title: string; cards: Card[]}[] = [
  {
    title: translate({id: 'home.start.title', message: 'Start here'}),
    cards: [
      {
        to: '/start/what-is-unguess',
        title: translate({id: 'home.start.what.title', message: 'What is UNGUESS?'}),
        text: translate({id: 'home.start.what.text', message: 'Test your product with real people and turn what they do into decisions.'}),
      },
      {
        to: '/start/key-concepts',
        title: translate({id: 'home.start.concepts.title', message: 'Key concepts'}),
        text: translate({id: 'home.start.concepts.text', message: 'Workspace, activity, severity, highlight: the words you will meet.'}),
      },
      {
        to: '/start/your-first-activity',
        title: translate({id: 'home.start.first.title', message: 'Your first activity'}),
        text: translate({id: 'home.start.first.text', message: 'Start from a template, your own recordings or an AI interview.'}),
      },
      {
        to: '/start/create-your-account',
        title: translate({id: 'home.start.account.title', message: 'Create your account'}),
        text: translate({id: 'home.start.account.text', message: 'Sign up with your work email or Google, or join your team.'}),
      },
    ],
  },
  {
    title: translate({id: 'home.popular.title', message: 'Popular features'}),
    cards: [
      {
        to: '/features/video-observations',
        title: translate({id: 'home.popular.videos.title', message: 'Videos and highlights'}),
        text: translate({id: 'home.popular.videos.text', message: 'Find the key moments without watching everything.'}),
      },
      {
        to: '/features/bugs',
        title: translate({id: 'home.popular.bugs.title', message: 'Bugs'}),
        text: translate({id: 'home.popular.bugs.text', message: 'Find, prioritize and share what to fix.'}),
      },
      {
        to: '/features/insights',
        title: translate({id: 'home.popular.insights.title', message: 'Insights'}),
        text: translate({id: 'home.popular.insights.text', message: 'Turn highlights into findings you can share.'}),
      },
      {
        to: '/features/ai-interviews',
        title: translate({id: 'home.popular.interviews.title', message: 'AI interviews'}),
        text: translate({id: 'home.popular.interviews.text', message: 'Hear your users without scheduling a single call.'}),
      },
      {
        to: '/features/plan-and-templates',
        title: translate({id: 'home.popular.templates.title', message: 'Templates and plans'}),
        text: translate({id: 'home.popular.templates.text', message: 'Set up your next test on your own.'}),
      },
      {
        to: '/features/hubs',
        title: translate({id: 'home.popular.hubs.title', message: 'Hubs'}),
        text: translate({id: 'home.popular.hubs.text', message: 'Analyze recordings you made yourself.'}),
      },
      {
        to: '/features/workspace-collaboration',
        title: translate({id: 'home.popular.collaboration.title', message: 'Workspace collaboration'}),
        text: translate({id: 'home.popular.collaboration.text', message: 'Bring your team into your tests.'}),
      },
      {
        to: '/features/ai-assistant-mcp',
        title: translate({id: 'home.popular.assistant.title', message: 'AI assistant'}),
        text: translate({id: 'home.popular.assistant.text', message: 'Ask your tests questions in plain language.'}),
      },
    ],
  },
  {
    title: translate({id: 'home.resources.title', message: 'Resources'}),
    cards: [
      {
        to: '/test-types/overview',
        title: translate({id: 'home.resources.types.title', message: 'Which test do I need?'}),
        text: translate({id: 'home.resources.types.text', message: 'Functional, UX research, accessibility and security.'}),
      },
      {
        to: '/integrations/export-your-data',
        title: translate({id: 'home.resources.export.title', message: 'Export your data'}),
        text: translate({id: 'home.resources.export.text', message: 'Take your bugs, highlights and reports anywhere.'}),
      },
      {
        to: '/help/faq',
        title: translate({id: 'home.resources.faq.title', message: 'FAQ'}),
        text: translate({id: 'home.resources.faq.text', message: 'Quick answers to the most common questions.'}),
      },
      {
        to: '/help/contact-support',
        title: translate({id: 'home.resources.support.title', message: 'Contact support'}),
        text: translate({id: 'home.resources.support.text', message: 'Talk to your CSM or our support team.'}),
      },
    ],
  },
];

// Opens the search palette of src/theme/SearchBar through its Ctrl/Cmd+K shortcut.
const openSearch = () =>
  window.dispatchEvent(new KeyboardEvent('keydown', {key: 'k', ctrlKey: true, metaKey: true}));

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({id: 'home.meta.title', message: 'Support Center'})}
      description={translate({
        id: 'home.meta.description',
        message: 'Guides, answers and help to get the most out of UNGUESS.',
      })}>
      <header className={styles.hero}>
        <h1>
          <Translate id="home.hero.title">How can we help?</Translate>
        </h1>
        <p>
          <Translate id="home.hero.subtitle">
            Guides and answers to test your product with real people and act on what they tell you.
          </Translate>
        </p>
        <button type="button" className={styles.search} onClick={openSearch}>
          <Translate id="home.hero.search">Search articles</Translate>
        </button>
      </header>
      <main className={styles.main}>
        {groups.map((group) => (
          <section key={group.title} className={styles.group}>
            <h2>{group.title}</h2>
            <div className={styles.grid}>
              {group.cards.map((card) => (
                <Link key={card.to} to={card.to} className={styles.card}>
                  <strong>{card.title}</strong>
                  <span>{card.text}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}
