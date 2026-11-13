import { Badge } from '@kryomlabs/ui';
import type { BadgeVariant } from '@kryomlabs/ui';
import type {
  EvidenceKind,
  HypothesisValidation,
  ResearchPriority,
  ResearchStatus,
} from '../../app/research.ts';

const statusVariant: Record<ResearchStatus, BadgeVariant> = {
  draft: 'neutral',
  active: 'teal',
  'on-hold': 'warning',
  completed: 'success',
};

const statusLabel: Record<ResearchStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  'on-hold': 'On hold',
  completed: 'Completed',
};

export function ResearchStatusBadge({ status }: { status: ResearchStatus }) {
  return <Badge variant={statusVariant[status]}>{statusLabel[status]}</Badge>;
}

const priorityVariant: Record<ResearchPriority, BadgeVariant> = {
  low: 'neutral',
  medium: 'teal',
  high: 'accent',
};

const priorityLabel: Record<ResearchPriority, string> = {
  low: 'Low priority',
  medium: 'Medium priority',
  high: 'High priority',
};

export function ResearchPriorityBadge({
  priority,
}: {
  priority: ResearchPriority;
}) {
  return (
    <Badge variant={priorityVariant[priority]}>{priorityLabel[priority]}</Badge>
  );
}

const kindVariant: Record<EvidenceKind, BadgeVariant> = {
  'verified-source': 'success',
  'researcher-observation': 'teal',
  'ai-interpretation': 'accent',
  'unverified-claim': 'warning',
};

const kindLabel: Record<EvidenceKind, string> = {
  'verified-source': 'Verified source evidence',
  'researcher-observation': 'Researcher observation',
  'ai-interpretation': 'AI-generated interpretation',
  'unverified-claim': 'Unverified claim',
};

export function EvidenceKindBadge({ kind }: { kind: EvidenceKind }) {
  return <Badge variant={kindVariant[kind]}>{kindLabel[kind]}</Badge>;
}

const validationVariant: Record<HypothesisValidation, BadgeVariant> = {
  untested: 'neutral',
  'under-investigation': 'warning',
  supported: 'success',
  contradicted: 'danger',
  inconclusive: 'teal',
};

const validationLabel: Record<HypothesisValidation, string> = {
  untested: 'Untested',
  'under-investigation': 'Under investigation',
  supported: 'Supported',
  contradicted: 'Contradicted',
  inconclusive: 'Inconclusive',
};

export function HypothesisValidationBadge({
  validation,
}: {
  validation: HypothesisValidation;
}) {
  return (
    <Badge variant={validationVariant[validation]}>
      {validationLabel[validation]}
    </Badge>
  );
}

/** Marks entries that exist only in local component state. */
export function LocalDraftBadge() {
  return <Badge variant="neutral">Local draft</Badge>;
}

/** Marks shipped demonstration records. */
export function SampleBadge() {
  return <Badge variant="accent">Sample</Badge>;
}
