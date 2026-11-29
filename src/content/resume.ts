import { BUILD_DATE, BUILD_MONTH } from '@/lib/date';

export type DateString = `${number}-${number}`;

export type EmploymentType = 'fulltime' | 'freelance' | 'contract';

export type ExperienceId =
  | 'kalron'
  | 'masblue'
  | 'onto'
  | 'rootstone'
  | 'dio'
  | 'dssolve'
  | 'miso'
  | 'flfi-okx'
  | 'flfi'
  | 'aligo'
  | 'studio-bloom'
  | 'ninefive'
  | '4depth';

export type ProjectId =
  | 'randibot'
  | 'momentir'
  | 'nursevillage'
  | 'flfi-exchange'
  | 'flfi-lending'
  | 'ontoh-vision'
  | 'rootstone-trading';

export type ProjectStatus = 'live' | 'discontinued' | 'internal';

export type SkillCategoryId = 'backend' | 'frontend' | 'db' | 'infra' | 'ai' | 'blockchain';

export type InterestId = 'infra' | 'ai' | 'blockchain' | 'network';

export interface Experience {
  id: ExperienceId;
  type: EmploymentType;
  role: string;
  start: DateString;
  end: DateString | 'present';
  stack: string[];
  url?: string;
  legacy?: boolean;
}

export interface Project {
  id: ProjectId;
  stack: string[];
  url?: string;
  status: ProjectStatus;
  featured?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  items: string[];
}

export type AvailabilityStatus = 'open' | 'limited' | 'closed';

export type WritingId =
  | 'this-site'
  | 'multi-tenant-saas'
  | 'agent-orchestration'
  | 'blue-green';

export interface ResumeData {
  profile: {
    emailUser: string;
    emailDomain: string;
    github: string;
    linkedin: string;
    dio: string;
    freelanceSite: string;
  };
  availability: AvailabilityStatus;
  keywords: string[];
  experiences: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  interests: InterestId[];
  writingIds: WritingId[];
  books: Array<{ title: string; author: string }>;
  tools: string[];
}

export const resume: ResumeData = {
  profile: {
    emailUser: 'fksak80',
    emailDomain: 'gmail.com',
    github: 'https://github.com/jaeyeong94',
    linkedin: 'https://linkedin.com/in/ted-ryu',
    dio: 'https://crew.dio.so',
    freelanceSite: 'https://heyted.dev',
  },
  availability: 'open',
  keywords: ['RAG', 'Multi-tenancy', 'Web3', 'NestJS', 'Event-driven'],
  writingIds: ['this-site', 'multi-tenant-saas', 'agent-orchestration', 'blue-green'],
  books: [
    { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
    { title: 'Domain-Driven Design Distilled', author: 'Vaughn Vernon' },
  ],
  tools: [
    'Claude Code',
    'VS Code',
    'JetBrains',
    'tmux',
    'Raycast',
    'Linear',
    '1Password',
    'Notion',
  ],
  experiences: [
    {
      id: 'kalron',
      type: 'fulltime',
      role: 'Tech Lead',
      start: '2026-05',
      end: 'present',
      stack: [
        'NestJS',
        'Next.js',
        'PostgreSQL (pgvector)',
        'Redis',
        'Prisma',
        'LINE Messaging API',
        'Gemini',
        'React',
        'Express',
        'AWS S3',
      ],
    },
    {
      id: 'dio',
      type: 'freelance',
      role: 'Full-stack Developer',
      start: '2023-11',
      end: '2025-09',
      stack: ['Node.js', 'NestJS', 'Next.js', 'PostgreSQL', 'Toss PG', 'LLM'],
      url: 'https://dio.so',
    },
    {
      id: 'masblue',
      type: 'freelance',
      role: 'Backend Engineer · AI Orchestration',
      start: '2026-02',
      end: 'present',
      stack: ['Node.js', 'TypeScript', 'AI Agents', 'LangChain', 'AWS', 'PostgreSQL'],
      url: 'https://www.masblue.studio/',
    },
    {
      id: 'rootstone',
      type: 'freelance',
      role: 'Software Engineer',
      start: '2023-11',
      end: '2026-10',
      stack: ['Node.js', 'Electron', 'PostgreSQL', 'Redis', 'WebSocket'],
      url: 'https://rootstone.io',
    },
    {
      id: 'onto',
      type: 'freelance',
      role: 'Backend Engineer',
      start: '2026-01',
      end: '2026-04',
      stack: ['Node.js', 'AWS', 'Cloudflare R2', 'RTSP', 'AI/Vision'],
      url: 'https://ontoh.co.kr/',
    },
    {
      id: 'dssolve',
      type: 'freelance',
      role: 'Backend Engineer',
      start: '2024-09',
      end: '2024-12',
      stack: ['NestJS', 'PostgreSQL', 'Multi-tenancy', 'ETL'],
      url: 'https://randibot.com/',
    },
    {
      id: 'miso',
      type: 'fulltime',
      role: 'Backend Engineer',
      start: '2023-06',
      end: '2023-09',
      stack: ['AWS Cognito', 'Node.js'],
      url: 'https://miso.kr/',
    },
    {
      id: 'flfi-okx',
      type: 'fulltime',
      role: 'Tech Lead · Backend',
      start: '2023-09',
      end: '2023-11',
      stack: ['OKX Broker API'],
    },
    {
      id: 'flfi',
      type: 'fulltime',
      role: 'Tech Lead · Backend',
      start: '2021-04',
      end: '2023-04',
      stack: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'AWS',
        'Vue 3',
        'SvelteKit',
        'web3.js',
        'Ethers.js',
      ],
    },
    {
      id: 'aligo',
      type: 'fulltime',
      role: 'Backend Engineer',
      start: '2019-08',
      end: '2021-04',
      stack: ['PHP 7', 'MySQL', 'CodeIgniter'],
      url: 'https://smartsms.aligo.in/',
    },
    {
      id: 'studio-bloom',
      type: 'fulltime',
      role: 'Backend Engineer',
      start: '2017-02',
      end: '2019-04',
      stack: ['PHP', 'Wordpress', 'MySQL', 'Paygate API'],
      legacy: true,
    },
    {
      id: 'ninefive',
      type: 'fulltime',
      role: 'Frontend Engineer',
      start: '2016-09',
      end: '2016-11',
      stack: ['JavaScript', 'jQuery', 'HTML5', 'CSS3'],
      url: 'https://www.ninefive.com/',
      legacy: true,
    },
    {
      id: '4depth',
      type: 'fulltime',
      role: 'Frontend Engineer',
      start: '2012-12',
      end: '2014-10',
      stack: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'SCSS', 'PHP'],
      url: 'https://4depth.com/',
      legacy: true,
    },
  ],
  projects: [
    {
      id: 'momentir',
      stack: ['Next.js', 'NestJS', 'OpenAI/LLM', 'Toss PG', 'PostgreSQL'],
      url: 'https://momentir.com',
      status: 'live',
      featured: true,
    },
    {
      id: 'randibot',
      stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Multi-tenancy'],
      url: 'https://randibot.com',
      status: 'live',
      featured: true,
    },
    {
      id: 'nursevillage',
      stack: ['Next.js', 'React Native', 'PostgreSQL'],
      url: 'https://nursevillage.com',
      status: 'live',
    },
    {
      id: 'flfi-exchange',
      stack: ['Node.js', 'PostgreSQL', 'Redis', 'WebSocket', 'OKX Broker API'],
      status: 'internal',
    },
    {
      id: 'flfi-lending',
      stack: ['NestJS', 'Vue 3', 'AWS', 'web3.js'],
      status: 'internal',
    },
    {
      id: 'ontoh-vision',
      stack: ['Node.js', 'RTSP', 'AI/Vision', 'Cloudflare R2'],
      status: 'internal',
    },
    {
      id: 'rootstone-trading',
      stack: ['Electron', 'Node.js', 'PostgreSQL', 'Redis'],
      status: 'internal',
    },
  ],
  skills: [
    {
      id: 'backend',
      items: [
        'Node.js',
        'NestJS',
        'Express',
        'TypeScript',
        'Python',
        'FastAPI',
        'Go',
        'Java / Spring Boot',
        'PHP',
      ],
    },
    {
      id: 'frontend',
      items: [
        'React',
        'Next.js',
        'Vue.js',
        'Nuxt.js',
        'Svelte',
        'SvelteKit',
        'TailwindCSS',
        'React Native',
        'Flutter',
      ],
    },
    {
      id: 'db',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'InfluxDB'],
    },
    {
      id: 'infra',
      items: ['AWS', 'Docker', 'Terraform', 'GitHub Actions', 'Nginx', 'RabbitMQ'],
    },
    {
      id: 'ai',
      items: ['OpenAI API', 'LangChain', 'RAG', 'Vector DB (Pinecone)'],
    },
    {
      id: 'blockchain',
      items: ['Ethereum', 'Solidity', 'Solana', 'web3.js', 'Ethers.js', 'Hardhat'],
    },
  ],
  interests: ['infra', 'ai', 'blockchain', 'network'],
};

export function monthsBetween(start: DateString, end: DateString | 'present', now = BUILD_DATE) {
  const [sy, sm] = start.split('-').map(Number);
  const endDate =
    end === 'present'
      ? now
      : (() => {
          const [ey, em] = end.split('-').map(Number);
          return new Date(ey, em - 1, 1);
        })();
  const startDate = new Date(sy, sm - 1, 1);
  return (
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth())
  );
}

// Total career length as Wanted counts it: a month counts once however many roles overlap it,
// each role's end month counts, and gaps between roles do not. 'present' runs through `now`.
export function careerMonths(
  experiences: ReadonlyArray<Pick<Experience, 'start' | 'end'>>,
  now: DateString = BUILD_MONTH,
) {
  const months = new Set<number>();
  for (const { start, end } of experiences) {
    const [sy, sm] = start.split('-').map(Number);
    const [ey, em] = (end === 'present' ? now : end).split('-').map(Number);
    for (let month = sy * 12 + sm; month <= ey * 12 + em; month++) months.add(month);
  }
  return months.size;
}
