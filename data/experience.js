export const roles = [
  {
    id: 'amex',
    org: 'American Express',
    context: 'Digital Wallet and Card Management',
    positions: [
      {
        title: 'Software Engineer III',
        dates: 'Dec 2024 – Oct 2026',
        location: 'Sunrise, FL',
        highlights: [
          'Developed 15+ features for the Digital Wallet service, supporting 100K+ monthly active users and processing ~10M monthly transactions in the US, using React, TypeScript, and RPC-based APIs.',
          'Increased profile completion rates by 18% by rebuilding the Profile page using React and TypeScript, redesigning component architecture, and improving state management and data modeling.',
          'Improved Customer Profile service availability from 99.00% to 99.94% by migrating phone and email modules from GraphQL to RPC-based APIs.',
          'Enabled the launch of Profile, Freeze Card, and Card Replacement services across 9 international markets by implementing internationalization (i18n) using React-Intl.',
          'Improved average page load speed by 30% across the Profile, Digital Wallet, Freeze Card, and Card Replacement pages by enforcing a 200KB React bundle budget and implementing lazy loading, code splitting, and image optimization.',
          'Automated the development workflow from Jira tickets to pull requests by building custom Claude Code skills for planning and implementation, integrating Jira via MCP and GitHub via CLI.',
        ],
      },
    ],
  },
  {
    id: 'rubylaw',
    org: 'RubyLaw',
    context: 'CMS and web platform for law firms',
    positions: [
      {
        title: 'Senior Software Engineer',
        dates: 'Jun 2020 – Nov 2024',
        location: 'Remote',
        highlights: [
          'Led the end-to-end implementation of 5 new client projects, making architectural decisions and coordinating with stakeholders, and contributed to 20+ live web applications using React, Express.js, and PostgreSQL.',
          'Reduced page load time by 10+ seconds by identifying a performance bottleneck and consolidating 22 API calls into 2 through query optimization.',
          'Automated Workday data imports into the RubyLaw CMS by building a scheduled Node.js integration that pulled data from the Workday SOAP API, mapped it to the CMS data model, and loaded it through the RubyLaw REST API.',
          'Completed content migrations for 4 new clients by writing Node.js scripts to export, transform, and import data from external SQL databases into the RubyLaw CMS.',
          'Resolved GitLab CI/CD deployment issues and supported media and URL processing workflows built on AWS S3, microservices, and RabbitMQ, using Kibana and Grafana for observability.',
        ],
      },
      {
        title: 'Software Engineer',
        dates: 'Sep 2019 – May 2020',
        location: 'New York, NY',
        highlights: [
          'Improved server-side PDF rendering across multiple projects by migrating from wkhtmltopdf to Puppeteer, resolving CSS and styling inconsistencies and improving browser compatibility.',
          'Implemented WCAG 2.1 Level AA compliance on a client website by resolving 40+ accessibility issues using semantic HTML, ARIA attributes, and keyboard navigation.',
          'Implemented and automated 100+ test cases using the Cypress.io testing framework, improving test reliability and reducing testing times in collaboration with the QA team and UI/UX designers.',
          'Reduced test execution time by 10+ minutes by caching access tokens, eliminating redundant login API calls and requiring only one authentication request per test suite.',
        ],
      },
    ],
  },
  {
    id: 'schoology',
    org: 'Schoology',
    context: 'Learning management platform',
    positions: [
      {
        title: 'Software Engineer',
        dates: 'Jun 2019 – Aug 2019',
        location: 'New York, NY',
        highlights: [
          'Built an autocomplete feature for the main application search using React and TypeScript, with 100% test coverage achieved through Jest and Enzyme.',
          'Developed a Chrome extension that enabled support staff to log in as clients and troubleshoot issues directly, integrating the Chrome Extension and Schoology APIs.',
        ],
      },
    ],
  },
  {
    id: 'bcc',
    org: 'CUNY Bronx Community College',
    context: 'Computer science department',
    positions: [
      {
        title: 'Computer Science Tutor',
        dates: 'Aug 2018 – Jun 2019',
        location: 'Bronx, NY',
        highlights: [
          'Tutored computer science students in Programming I and II, data structures, and algorithms using Python.',
          'Helped students understand fundamental programming concepts, such as variables, loops, functions, and classes, as well as more advanced data structures and algorithms concepts.',
          'Assisted students with debugging and implementing their Python programs.',
        ],
      },
    ],
  },
];

export const education = [
  { school: 'Florida International University', credential: 'MS, Computer Science', dates: '2024 – 2026' },
  { school: 'Lehman College, CUNY', credential: 'BS, Computer Science', dates: '2019 – 2020' },
  { school: 'Bronx Community College, CUNY', credential: 'AS, Computer Science', dates: '2017 – 2018' },
];

export const honors = [
  'Phi Theta Kappa Honor Society member',
  'Guttman Transfer Scholarship recipient',
  'Bronx Community College Foundation Scholarship recipient',
  'CUNY Athletic Conference Scholar-Athlete Award (×2)',
];
