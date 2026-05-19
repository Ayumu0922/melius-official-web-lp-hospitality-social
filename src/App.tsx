import { useEffect, useMemo, useState } from 'react';
import { MenuLink, PillLink, TextButton, ToggleButton } from './components/ui';
import kitchenCatering from './assets/kitchen-catering.png';
import seasonalProduce from './assets/seasonal-produce.png';
import terraceService from './assets/terrace-service.png';

type Language = 'en' | 'ja';
type Theme = 'light' | 'dark';
type ThemePreference = Theme | 'system';
type ImageKey = keyof typeof imageMap;

const LANGUAGE_STORAGE_KEY = 'hospitality-social-language';
const THEME_STORAGE_KEY = 'hospitality-social-theme';

const imageMap = {
  kitchenCatering,
  seasonalProduce,
  terraceService,
};

const navTargets = ['#services', '#references', '#workflow', '#contact'];

const copy = {
  en: {
    brand: 'PINK TABLE',
    brandSub: 'social studio',
    menu: 'MENU',
    close: 'CLOSE',
    project: 'START A PROJECT',
    message: 'Message',
    nav: ['Services', 'References', 'Workflow', 'Contact'],
    hero: {
      eyebrow: 'Be Different',
      title: "LET'S GO VIRAL",
      subtitle: 'Social media and creator campaigns for hotels, restaurants, and destination brands.',
    },
    stats: [
      { value: '15+', label: 'In-house specialists' },
      { value: '400+', label: 'Creator contacts' },
      { value: '150+', label: 'Hospitality launches' },
    ],
    servicesTitle: 'Our services',
    services: [
      {
        title: 'Content Production',
        body: 'Photo shoots, short-form video, drone moments, model casting, and social-ready editing for properties and restaurants.',
        cta: 'Plan content',
        image: 'terraceService' as ImageKey,
      },
      {
        title: 'Creator Partnerships',
        body: 'Creator shortlists, stay concepts, briefing, scheduling, usage rights, and campaign reporting for each market.',
        cta: 'Find creators',
        image: 'seasonalProduce' as ImageKey,
      },
      {
        title: 'Social Growth',
        body: 'Channel strategy, posting calendars, trend research, paid boosts, and monthly optimization for always-on visibility.',
        cta: 'Grow channels',
        image: 'kitchenCatering' as ImageKey,
      },
    ],
    vibe: ['Young', 'Pink vibes', 'Minds'],
    partnersTitle: 'Our partners',
    partners: [
      'LUMA STAY',
      'BASIL BAR',
      'RIDGE SPA',
      'NORTH PIER',
      'MELLOW INN',
      'VILLA ORBIT',
      'KAI DINING',
      'FJORD CLUB',
      'TERRA HOST',
      'SALT ROOM',
    ],
    referencesTitle: 'References',
    truth: 'Nothing but the truth',
    reviews: [
      {
        company: 'Luma Stay',
        quote:
          'The team translated our quiet property into energetic reels without losing the atmosphere our guests love.',
        name: 'Mika Rowan',
        role: 'Owner',
      },
      {
        company: 'Basil Bar',
        quote:
          'Campaign planning finally felt calm. Creators arrived prepared, the content looked sharp, and the launch week had momentum.',
        name: 'Ren Sato',
        role: 'Brand lead',
      },
      {
        company: 'Ridge Spa',
        quote:
          'They understood how to make service, rooms, food, and people feel connected across every channel.',
        name: 'Clara Weiss',
        role: 'Marketing director',
      },
      {
        company: 'North Pier',
        quote:
          'The workflow is structured, fast, and still creative. We knew what would be posted before the crew arrived.',
        name: 'Noah Bell',
        role: 'General manager',
      },
    ],
    workflowTitle: 'Our workflow',
    workflow: [
      {
        step: '01.',
        title: 'Personal briefing',
        body: 'We map the place, the seasonal offer, the guest profile, and the channels that need the most attention.',
      },
      {
        step: '02.',
        title: 'Concept and creator fit',
        body: 'The campaign book defines formats, mood, shot lists, creator profiles, and a clear publishing rhythm.',
      },
      {
        step: '03.',
        title: 'Production and launch',
        body: 'Content days are scheduled tightly, assets are edited for social, and the launch calendar is ready to ship.',
      },
      {
        step: '04.',
        title: 'Monitoring and optimization',
        body: 'We read performance, adjust hooks and media, and build the next month from the strongest signals.',
      },
    ],
    and: 'AND',
    viral: 'We go viral',
    then: 'Then',
    contactTitle: "LET'S WORK TOGETHER",
    email: 'hello@pinktable.example',
    socials: ['Instagram', 'TikTok', 'WhatsApp'],
    footerLinks: ['Imprint', 'Privacy', 'Cookies'],
  },
  ja: {
    brand: 'PINK TABLE',
    brandSub: 'social studio',
    menu: 'MENU',
    close: 'CLOSE',
    project: 'プロジェクト相談',
    message: 'メッセージ',
    nav: ['サービス', '事例', 'ワークフロー', '問い合わせ'],
    hero: {
      eyebrow: 'Be Different',
      title: 'LET’S GO VIRAL',
      subtitle: 'ホテル、レストラン、デスティネーションブランドのためのSNSとクリエイター施策。',
    },
    stats: [
      { value: '15+', label: '社内スペシャリスト' },
      { value: '400+', label: 'クリエイター接点' },
      { value: '150+', label: 'ホスピタリティ案件' },
    ],
    servicesTitle: 'サービス',
    services: [
      {
        title: 'Content Production',
        body: '写真、ショート動画、ドローン、モデル手配、SNS向け編集まで、施設や飲食店の空気感を短く強く届けます。',
        cta: '制作を相談',
        image: 'terraceService' as ImageKey,
      },
      {
        title: 'Creator Partnerships',
        body: '市場に合うクリエイター選定、滞在企画、ブリーフィング、スケジュール、利用範囲、レポートを整理します。',
        cta: '候補を見る',
        image: 'seasonalProduce' as ImageKey,
      },
      {
        title: 'Social Growth',
        body: 'チャネル戦略、投稿カレンダー、トレンド調査、広告ブースト、月次改善で継続的な視認性を作ります。',
        cta: '運用を伸ばす',
        image: 'kitchenCatering' as ImageKey,
      },
    ],
    vibe: ['Young', 'Pink vibes', 'Minds'],
    partnersTitle: 'パートナー',
    partners: [
      'LUMA STAY',
      'BASIL BAR',
      'RIDGE SPA',
      'NORTH PIER',
      'MELLOW INN',
      'VILLA ORBIT',
      'KAI DINING',
      'FJORD CLUB',
      'TERRA HOST',
      'SALT ROOM',
    ],
    referencesTitle: '事例の声',
    truth: 'Nothing but the truth',
    reviews: [
      {
        company: 'Luma Stay',
        quote: '静かな宿の魅力を、雰囲気を壊さず勢いのあるリールへ変換してくれました。',
        name: 'Mika Rowan',
        role: 'Owner',
      },
      {
        company: 'Basil Bar',
        quote: '企画がとても整理されていて、クリエイター来店前に投稿の流れまで見えていました。',
        name: 'Ren Sato',
        role: 'Brand lead',
      },
      {
        company: 'Ridge Spa',
        quote: 'サービス、客室、食、スタッフの表情を一つの体験として見せる視点がありました。',
        name: 'Clara Weiss',
        role: 'Marketing director',
      },
      {
        company: 'North Pier',
        quote: '進行は構造的で速く、それでも表現は新鮮でした。翌月への改善も明確です。',
        name: 'Noah Bell',
        role: 'General manager',
      },
    ],
    workflowTitle: 'ワークフロー',
    workflow: [
      {
        step: '01.',
        title: 'ヒアリング',
        body: '場所、季節の打ち出し、ゲスト像、強化したいチャネルを最初に整理します。',
      },
      {
        step: '02.',
        title: '企画とクリエイター設計',
        body: 'フォーマット、ムード、撮影リスト、候補者、公開リズムをキャンペーンブックにまとめます。',
      },
      {
        step: '03.',
        title: '制作と公開',
        body: '撮影日を効率よく設計し、SNS向けに編集したうえで公開カレンダーへ落とし込みます。',
      },
      {
        step: '04.',
        title: '分析と改善',
        body: '反応を読み、フックや素材を調整し、強いシグナルから次月の運用を組みます。',
      },
    ],
    and: 'AND',
    viral: 'We go viral',
    then: 'Then',
    contactTitle: 'LET’S WORK TOGETHER',
    email: 'hello@pinktable.example',
    socials: ['Instagram', 'TikTok', 'WhatsApp'],
    footerLinks: ['Imprint', 'Privacy', 'Cookies'],
  },
};

function getQueryValue(keys: string[]) {
  if (typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);
  for (const key of keys) {
    const value = params.get(key);
    if (value) {
      return value;
    }
  }

  return null;
}

function readLanguagePreference(): Language {
  const queryLanguage = getQueryValue(['locale', 'lang', 'language', 'melius_locale']);
  if (queryLanguage === 'ja' || queryLanguage === 'en') {
    return queryLanguage;
  }

  if (typeof window !== 'undefined') {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (storedLanguage === 'ja' || storedLanguage === 'en') {
      return storedLanguage;
    }
  }

  return 'en';
}

function resolveTheme(preference: ThemePreference): Theme {
  if (preference === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  return preference;
}

function readThemePreference(): ThemePreference {
  const queryTheme = getQueryValue(['theme', 'themeMode', 'colorScheme', 'melius_theme']);
  if (queryTheme === 'light' || queryTheme === 'dark' || queryTheme === 'system') {
    return queryTheme;
  }

  if (typeof window !== 'undefined') {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
      return storedTheme;
    }
  }

  return 'light';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => readLanguagePreference());
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => readThemePreference());
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const theme = resolveTheme(themePreference);
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = themePreference;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
  }, [theme, themePreference]);

  useEffect(() => {
    if (themePreference !== 'system') {
      return undefined;
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      const nextTheme = resolveTheme('system');
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      document.documentElement.style.colorScheme = nextTheme;
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [themePreference]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nextLanguage = useMemo(() => (language === 'en' ? 'ja' : 'en'), [language]);

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} data-melius-ui-id="site-header">
        <div className="header-actions header-actions--left">
          <PillLink href="#contact" data-melius-ui-id="header-project-link">
            {text.project}
          </PillLink>
          <a className="round-link" href="#contact" aria-label={text.message} data-melius-ui-id="header-message-link">
            <span aria-hidden="true">DM</span>
          </a>
          <button
            className="language-pill"
            type="button"
            onClick={() => setLanguage(nextLanguage)}
            data-melius-ui-id="language-toggle"
          >
            {language.toUpperCase()}
          </button>
        </div>

        <a className="brand-lockup" href="#top" aria-label={text.brand} data-melius-ui-id="brand-lockup">
          <span>{text.brand}</span>
          <small>{text.brandSub}</small>
        </a>

        <div className="header-actions header-actions--right">
          <button
            className="menu-pill"
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            data-melius-ui-id="menu-open-button"
          >
            <span aria-hidden="true">-&gt;</span>
            {text.menu}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} data-melius-ui-id="mobile-menu">
        <div className="mobile-menu__bar">
          <span>{text.brand}</span>
          <TextButton onClick={() => setMenuOpen(false)}>{text.close}</TextButton>
        </div>
        <nav aria-label="Menu">
          {text.nav.map((item, index) => (
            <MenuLink key={item} href={navTargets[index]} onClick={() => setMenuOpen(false)}>
              {item}
            </MenuLink>
          ))}
        </nav>
        <div className="drawer-controls">
          <ToggleButton active={language === 'en'} onClick={() => setLanguage('en')}>
            EN
          </ToggleButton>
          <ToggleButton active={language === 'ja'} onClick={() => setLanguage('ja')}>
            JA
          </ToggleButton>
          <ToggleButton active={theme === 'light'} onClick={() => setThemePreference('light')}>
            LIGHT
          </ToggleButton>
          <ToggleButton active={theme === 'dark'} onClick={() => setThemePreference('dark')}>
            DARK
          </ToggleButton>
        </div>
      </div>

      <main id="top">
        <section className="hero-section" data-melius-ui-id="hero-section">
          <div className="hero-media" aria-hidden="true">
            <img src={terraceService} alt="" />
            <img src={kitchenCatering} alt="" />
          </div>
          <div className="hero-tint" aria-hidden="true" />
          <p className="hero-eyebrow" data-melius-ui-id="hero-eyebrow">
            {text.hero.eyebrow}
          </p>
          <div className="hero-copy">
            <h1 data-melius-ui-id="hero-title">{text.hero.title}</h1>
            <p data-melius-ui-id="hero-subtitle">{text.hero.subtitle}</p>
          </div>
          <div className="hero-mobile-cta">
            <PillLink href="#contact" data-melius-ui-id="hero-mobile-project-link">
              {text.project}
            </PillLink>
          </div>
        </section>

        <section className="stats-section" aria-label="Performance metrics" data-melius-ui-id="stats-section">
          {text.stats.map((item) => (
            <div className="stat-block" key={item.value} data-melius-ui-id={`stat-${item.value.replace('+', 'plus')}`}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section id="services" className="services-section" data-melius-ui-id="services-section">
          <h2 className="section-label" data-melius-ui-id="services-title">
            {text.servicesTitle}
          </h2>
          {text.services.map((service, index) => (
            <article
              className={`service-row service-row--${index % 2 === 0 ? 'hot' : 'soft'}`}
              key={service.title}
              data-melius-ui-id={`service-${index + 1}`}
            >
              <div className="service-copy">
                <h3>{service.title}</h3>
                <PillLink href="#contact" data-melius-ui-id={`service-${index + 1}-cta`}>
                  {service.cta}
                </PillLink>
                <p>{service.body}</p>
              </div>
              <div className="service-image">
                <img src={imageMap[service.image]} alt="" />
              </div>
            </article>
          ))}
        </section>

        <section className="vibe-section" aria-label="Brand statement" data-melius-ui-id="vibe-section">
          {text.vibe.map((word) => (
            <h2 key={word}>{word}</h2>
          ))}
        </section>

        <section className="partners-section" data-melius-ui-id="partners-section">
          <h2>{text.partnersTitle}</h2>
          <div className="partner-grid">
            {text.partners.map((partner) => (
              <div className="partner-mark" key={partner} data-melius-ui-id={`partner-${partner.toLowerCase().replace(/\s+/g, '-')}`}>
                {partner}
              </div>
            ))}
          </div>
        </section>

        <section id="references" className="reviews-section" data-melius-ui-id="reviews-section">
          <p className="section-label">{text.referencesTitle}</p>
          <h2>{text.truth}</h2>
          <div className="review-track">
            {text.reviews.map((review, index) => (
              <article className="review-card" key={`${review.company}-${review.name}`} data-melius-ui-id={`review-${index + 1}`}>
                <div>
                  <p className="review-company">{review.company}</p>
                  <p className="stars" aria-label="Five star rating">
                    *****
                  </p>
                  <blockquote>{review.quote}</blockquote>
                </div>
                <footer>
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="workflow-section" data-melius-ui-id="workflow-section">
          <h2>{text.workflowTitle}</h2>
          <div className="workflow-list">
            {text.workflow.map((item, index) => (
              <article key={item.step} data-melius-ui-id={`workflow-step-${index + 1}`}>
                <span>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="then-section" data-melius-ui-id="then-section">
          <h2>{text.and}</h2>
          <strong>{text.viral}</strong>
          <h2>{text.then}</h2>
        </section>
      </main>

      <footer id="contact" className="site-footer" data-melius-ui-id="site-footer">
        <h2>{text.contactTitle}</h2>
        <div className="footer-grid">
          <div>
            <a className="footer-email" href={`mailto:${text.email}`} data-melius-ui-id="footer-email">
              {text.email}
            </a>
            <div className="social-links" data-melius-ui-id="footer-social-links">
              {text.socials.map((social) => (
                <a href="#contact" key={social}>
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-brand">
            <span>{text.brand}</span>
            <small>{text.brandSub}</small>
          </div>
          <div className="footer-links" data-melius-ui-id="footer-legal-links">
            {text.footerLinks.map((link) => (
              <a href="#contact" key={link}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
