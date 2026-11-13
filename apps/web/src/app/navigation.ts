import type { LucideIcon } from 'lucide-react';
import {
  Atom,
  BookOpen,
  BrainCircuit,
  Cpu,
  FileText,
  FlaskConical,
  Layers,
  LayoutDashboard,
  ScrollText,
  Settings,
  ShieldCheck,
  TestTube2,
  Wrench,
} from 'lucide-react';
import type { BadgeVariant, BreadcrumbItem } from '@kryomlabs/ui';
import { findResearchSection } from './research.ts';

export type ModuleStatus = 'available' | 'in-development' | 'planned';

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  status: ModuleStatus;
  tagline: string;
  description: string;
  capabilities: string[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const STATUS_LABEL: Record<ModuleStatus, string> = {
  available: 'Available',
  'in-development': 'In development',
  planned: 'Planned',
};

export const STATUS_BADGE: Record<ModuleStatus, BadgeVariant> = {
  available: 'success',
  'in-development': 'warning',
  planned: 'neutral',
};

export const navigation: NavSection[] = [
  {
    title: 'Overview',
    items: [
      {
        path: '/',
        label: 'Command Center',
        icon: LayoutDashboard,
        status: 'available',
        tagline: 'Platform home and status',
        description:
          'Home of the KryomLabs platform: module navigation, platform status, and entry points into research workflows.',
        capabilities: [],
      },
    ],
  },
  {
    title: 'Research',
    items: [
      {
        path: '/research',
        label: 'Research Workspace',
        icon: FlaskConical,
        status: 'in-development',
        tagline: 'Investigations in progress',
        description:
          'Working area for active scientific investigations: questions, hypotheses, plans, and findings under development.',
        capabilities: [
          'Track open research questions',
          'Draft and review hypotheses',
          'Link plans to evidence',
        ],
      },
      {
        path: '/programs',
        label: 'Research Programs',
        icon: Layers,
        status: 'in-development',
        tagline: 'Long-term program portfolio',
        description:
          'Portfolio of long-term interdisciplinary research programs, their goals, milestones, and participating divisions.',
        capabilities: [
          'Browse program portfolio',
          'Follow program milestones',
          'See division participation',
        ],
      },
      {
        path: '/divisions',
        label: 'Scientific Divisions',
        icon: Atom,
        status: 'planned',
        tagline: 'Disciplines and teams',
        description:
          'Scientific divisions organizing KryomLabs expertise across disciplines, methods, and shared instrumentation.',
        capabilities: [
          'Division directory and mandates',
          'Methods and instrumentation',
          'Cross-division collaboration',
        ],
      },
    ],
  },
  {
    title: 'Knowledge',
    items: [
      {
        path: '/knowledge',
        label: 'Knowledge & Evidence',
        icon: BookOpen,
        status: 'in-development',
        tagline: 'Evidence base',
        description:
          'Evidence-based knowledge repository: curated findings, sources, and confidence assessments behind every claim.',
        capabilities: [
          'Search curated findings',
          'Inspect sources and provenance',
          'Review confidence assessments',
        ],
      },
      {
        path: '/briefs',
        label: 'Research Briefs',
        icon: FileText,
        status: 'planned',
        tagline: 'Distilled findings',
        description:
          'Concise research briefs distilling investigations into decisions, recommendations, and open questions.',
        capabilities: [
          'Published brief library',
          'Review and approval trail',
          'Brief subscriptions',
        ],
      },
      {
        path: '/publications',
        label: 'Publications & IP',
        icon: ScrollText,
        status: 'planned',
        tagline: 'Outputs and rights',
        description:
          'Record of publications, preprints, patents, and intellectual property produced by KryomLabs research.',
        capabilities: [
          'Publication catalog',
          'Patent and IP register',
          'Attribution records',
        ],
      },
    ],
  },
  {
    title: 'Experimentation',
    items: [
      {
        path: '/experiments',
        label: 'Experiments',
        icon: TestTube2,
        status: 'planned',
        tagline: 'Designed and tracked trials',
        description:
          'Design, preregistration, execution tracking, and analysis of physical and field experiments.',
        capabilities: [
          'Experiment design records',
          'Preregistration trail',
          'Results and analysis links',
        ],
      },
      {
        path: '/computational-lab',
        label: 'Computational Lab',
        icon: Cpu,
        status: 'in-development',
        tagline: 'Compute-backed research',
        description:
          'Computational research environment for simulations, analyses, and reproducible compute workflows.',
        capabilities: [
          'Submit compute workflows',
          'Track runs and costs',
          'Reproduce published analyses',
        ],
      },
      {
        path: '/usis',
        label: 'USIS',
        icon: BrainCircuit,
        status: 'planned',
        tagline: 'Future investigation layer',
        description:
          'Universal Scientific Intelligence System: a planned AI-assisted layer for investigation support. No USIS engines are operational.',
        capabilities: [
          'Assisted literature review',
          'Hypothesis support tooling',
          'Governed autonomous pilots',
        ],
      },
    ],
  },
  {
    title: 'Engineering',
    items: [
      {
        path: '/engineering',
        label: 'Engineering Workspace',
        icon: Wrench,
        status: 'planned',
        tagline: 'Build and maintain',
        description:
          'Engineering workspace for platform systems, instrumentation software, and research infrastructure.',
        capabilities: [
          'System inventory',
          'Build and deploy tracking',
          'Incident records',
        ],
      },
    ],
  },
  {
    title: 'Governance',
    items: [
      {
        path: '/governance',
        label: 'Governance & Security',
        icon: ShieldCheck,
        status: 'planned',
        tagline: 'Oversight and protection',
        description:
          'Human governance, review boards, access policy, audit trails, and security posture for all platform activity.',
        capabilities: [
          'Review board queues',
          'Access policy management',
          'Audit trail inspection',
        ],
      },
      {
        path: '/administration',
        label: 'Administration',
        icon: Settings,
        status: 'planned',
        tagline: 'Platform operations',
        description:
          'Operational administration: members, roles, environments, configuration, and platform health.',
        capabilities: [
          'Member and role management',
          'Environment configuration',
          'Platform health overview',
        ],
      },
    ],
  },
];

export interface LocatedRoute {
  section: NavSection;
  item: NavItem;
}

export function findRoute(pathname: string): LocatedRoute | null {
  for (const section of navigation) {
    for (const item of section.items) {
      if (item.path === pathname) {
        return { section, item };
      }
      // Research sub-routes (e.g. `/research/questions`) belong to the
      // Research Workspace module for sidebar highlighting and titles.
      if (item.path === '/research' && pathname.startsWith('/research/')) {
        return { section, item };
      }
    }
  }
  return null;
}

export function breadcrumbsFor(pathname: string): BreadcrumbItem[] {
  const researchSection = findResearchSection(pathname);
  if (researchSection) {
    return [
      { label: 'Command Center', href: '/' },
      { label: 'Research Workspace', href: '/research' },
      { label: researchSection.label },
    ];
  }
  const located = findRoute(pathname);
  if (!located) {
    return [{ label: 'Command Center', href: '/' }, { label: 'Not found' }];
  }
  if (located.item.path === '/') {
    return [{ label: 'Command Center' }];
  }
  return [
    { label: 'Command Center', href: '/' },
    { label: located.section.title },
    { label: located.item.label },
  ];
}
