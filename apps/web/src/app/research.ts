import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  ClipboardList,
  Database,
  FileText,
  FlaskConical,
  Lightbulb,
  NotebookPen,
  CircleHelp,
} from 'lucide-react';

/**
 * Centralized Research Workspace configuration.
 *
 * All research routes live under `/research/*`. The global `/briefs` route is
 * a separate module and is intentionally not part of this configuration.
 */

export interface ResearchSection {
  path: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  description: string;
}

export const researchSections: ResearchSection[] = [
  {
    path: '/research',
    label: 'Research Workspace',
    shortLabel: 'Overview',
    icon: FlaskConical,
    description: 'Workspace status, workflow, and entry points.',
  },
  {
    path: '/research/questions',
    label: 'Research Questions',
    shortLabel: 'Questions',
    icon: CircleHelp,
    description: 'Organize research questions and objectives.',
  },
  {
    path: '/research/sources',
    label: 'Source Discovery',
    shortLabel: 'Sources',
    icon: BookOpen,
    description: 'Find and review scientific literature.',
  },
  {
    path: '/research/evidence',
    label: 'Evidence Collection',
    shortLabel: 'Evidence',
    icon: Database,
    description: 'Organize evidence and assess confidence.',
  },
  {
    path: '/research/notes',
    label: 'Research Notes',
    shortLabel: 'Notes',
    icon: NotebookPen,
    description: 'Capture observations and working notes.',
  },
  {
    path: '/research/hypotheses',
    label: 'Hypothesis Workspace',
    shortLabel: 'Hypotheses',
    icon: Lightbulb,
    description: 'Draft and compare scientific hypotheses.',
  },
  {
    path: '/research/investigations',
    label: 'Investigation Plans',
    shortLabel: 'Investigations',
    icon: ClipboardList,
    description: 'Plan investigations and validation criteria.',
  },
  {
    path: '/research/briefs',
    label: 'Research Briefs',
    shortLabel: 'Briefs',
    icon: FileText,
    description: 'Draft structured research briefs.',
  },
];

/**
 * Resolve a `/research/*` sub-path to its section. The overview route
 * (`/research`) is handled by the global navigation and returns undefined.
 */
export function findResearchSection(pathname: string): ResearchSection | null {
  if (pathname === '/research') {
    return null;
  }
  return (
    researchSections.find(
      (section) => section.path !== '/research' && section.path === pathname,
    ) ?? null
  );
}

/* ------------------------------------------------------------------ */
/* Domain models (frontend drafts only, no backend persistence)        */
/* ------------------------------------------------------------------ */

export type ResearchStatus = 'draft' | 'active' | 'on-hold' | 'completed';
export type ResearchPriority = 'low' | 'medium' | 'high';
export type HypothesisValidation =
  | 'untested'
  | 'under-investigation'
  | 'supported'
  | 'contradicted'
  | 'inconclusive';

export type EvidenceKind =
  | 'verified-source'
  | 'researcher-observation'
  | 'ai-interpretation'
  | 'unverified-claim';

export interface ResearchQuestion {
  id: string;
  title: string;
  objective: string;
  domain: string;
  scope: string;
  priority: ResearchPriority;
  status: ResearchStatus;
  references: string;
}

export interface SourceRecord {
  id: string;
  title: string;
  authors: string;
  year: string;
  venue: string;
  sourceType: string;
  domain: string;
  /** All records shipped with the UI are illustrative samples. */
  sample: boolean;
}

export interface EvidenceItem {
  id: string;
  title: string;
  sourceReference: string;
  evidenceType: string;
  question: string;
  kind: EvidenceKind;
  verification: string;
  notes: string;
  provenance: string;
}

export interface ResearchNote {
  id: string;
  title: string;
  project: string;
  observationType: string;
  sources: string;
  body: string;
}

export interface Hypothesis {
  id: string;
  statement: string;
  question: string;
  supporting: string;
  contradicting: string;
  assumptions: string;
  expectedObservations: string;
  validation: HypothesisValidation;
}

export interface InvestigationPlan {
  id: string;
  objective: string;
  question: string;
  methodology: string;
  steps: string;
  resources: string;
  expectedObservations: string;
  validationCriteria: string;
  status: ResearchStatus;
}

/* ------------------------------------------------------------------ */
/* Option lists                                                        */
/* ------------------------------------------------------------------ */

export const RESEARCH_DOMAINS = [
  'Biology',
  'Chemistry',
  'Physics',
  'Earth science',
  'Medicine',
  'Computer science',
  'Mathematics',
  'Engineering',
  'Other',
] as const;

export const SOURCE_TYPES = [
  'Journal article',
  'Preprint',
  'Book',
  'Dataset',
  'Conference paper',
  'Report',
  'Other',
] as const;

export const RESEARCH_STATUSES: Array<{
  value: ResearchStatus;
  label: string;
}> = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'on-hold', label: 'On hold' },
  { value: 'completed', label: 'Completed' },
];

export const RESEARCH_PRIORITIES: Array<{
  value: ResearchPriority;
  label: string;
}> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const HYPOTHESIS_VALIDATIONS: Array<{
  value: HypothesisValidation;
  label: string;
}> = [
  { value: 'untested', label: 'Untested' },
  { value: 'under-investigation', label: 'Under investigation' },
  { value: 'supported', label: 'Supported' },
  { value: 'contradicted', label: 'Contradicted' },
  { value: 'inconclusive', label: 'Inconclusive' },
];

export const EVIDENCE_KINDS: Array<{ value: EvidenceKind; label: string }> = [
  { value: 'verified-source', label: 'Verified source evidence' },
  { value: 'researcher-observation', label: 'Researcher observation' },
  { value: 'ai-interpretation', label: 'AI-generated interpretation' },
  { value: 'unverified-claim', label: 'Unverified claim' },
];

export const EVIDENCE_TYPES = [
  'Direct quotation',
  'Paraphrased finding',
  'Dataset excerpt',
  'Researcher observation',
  'Interpretive note',
  'Other',
] as const;

export const EVIDENCE_VERIFICATIONS = [
  'Unreviewed',
  'Under review',
  'Confirmed by researcher',
] as const;

export const OBSERVATION_TYPES = [
  'Observation',
  'Idea',
  'Open question',
  'Method note',
  'Meeting note',
  'Other',
] as const;

/* ------------------------------------------------------------------ */
/* Illustrative sample records (layout only, never real citations)     */
/* ------------------------------------------------------------------ */

export const SAMPLE_SOURCES: SourceRecord[] = [
  {
    id: 'sample-1',
    title: 'Sample record: illustrative journal entry',
    authors: 'Sample Author',
    year: '2024',
    venue: 'Demo venue (not a real publication)',
    sourceType: 'Journal article',
    domain: 'Biology',
    sample: true,
  },
  {
    id: 'sample-2',
    title: 'Sample record: illustrative dataset entry',
    authors: 'Sample Author; Example Contributor',
    year: '2023',
    venue: 'Demo repository (not a real dataset)',
    sourceType: 'Dataset',
    domain: 'Earth science',
    sample: true,
  },
  {
    id: 'sample-3',
    title: 'Sample record: illustrative preprint entry',
    authors: 'Example Contributor',
    year: '2025',
    venue: 'Demo server (not a real preprint)',
    sourceType: 'Preprint',
    domain: 'Physics',
    sample: true,
  },
];

/* ------------------------------------------------------------------ */
/* Research brief template (headings and guidance only)                */
/* ------------------------------------------------------------------ */

export interface BriefSection {
  id: string;
  title: string;
  guidance: string;
}

export const BRIEF_SECTIONS: BriefSection[] = [
  {
    id: 'question',
    title: 'Research question',
    guidance:
      'State the research question this brief addresses. No question has been recorded yet.',
  },
  {
    id: 'summary',
    title: 'Executive summary',
    guidance:
      'Summarize the brief in a few sentences once research content exists. Nothing has been written yet.',
  },
  {
    id: 'background',
    title: 'Background',
    guidance:
      'Describe the background and motivation. This template ships without background content.',
  },
  {
    id: 'knowledge',
    title: 'Existing knowledge',
    guidance:
      'Record what is already known from connected sources. No sources are connected yet.',
  },
  {
    id: 'evidence',
    title: 'Evidence collected',
    guidance:
      'List evidence collected for this brief. No evidence records exist yet.',
  },
  {
    id: 'supporting',
    title: 'Supporting findings',
    guidance:
      'Record findings that support the working hypothesis. No findings have been recorded.',
  },
  {
    id: 'contradicting',
    title: 'Contradicting findings',
    guidance:
      'Record findings that contradict the working hypothesis. No findings have been recorded.',
  },
  {
    id: 'gaps',
    title: 'Research gaps',
    guidance:
      'Identify gaps in current knowledge. No gap analysis has been performed.',
  },
  {
    id: 'hypotheses',
    title: 'Hypotheses',
    guidance:
      'List candidate hypotheses. Hypotheses drafted here are not validated discoveries.',
  },
  {
    id: 'investigation',
    title: 'Proposed investigation',
    guidance:
      'Outline the proposed investigation. Plans drafted here are never executed automatically.',
  },
  {
    id: 'limitations',
    title: 'Limitations',
    guidance:
      'Document limitations of the evidence and analysis. No analysis has been performed.',
  },
  {
    id: 'references',
    title: 'References',
    guidance:
      'References will appear here once real sources are connected. This template contains no references.',
  },
];
