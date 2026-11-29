import type { ComponentType } from 'react';
import type { Locale } from '@/lib/i18n';
import { resume, type WritingId } from '@/content/resume';
import ThisSite, { meta as thisSiteMeta } from '@/content/writing/posts/this-site';
import MultiTenantSaas, {
  meta as multiTenantMeta,
} from '@/content/writing/posts/multi-tenant-saas';
import AgentOrchestration, {
  meta as agentMeta,
} from '@/content/writing/posts/agent-orchestration';
import BlueGreen, { meta as blueGreenMeta } from '@/content/writing/posts/blue-green';

export interface WritingPostMeta {
  slug: WritingId;
  date: string;
}

export interface WritingPostDefinition {
  Component: ComponentType<{ locale: Locale }>;
  meta: WritingPostMeta;
  /** false keeps the post out of the export: no page, list entry, JSON-LD or sitemap URL. */
  listed?: boolean;
}

// Every post is unlisted until the owner rewrites it (blue-green also needs its canary/Argo
// Rollouts description replaced). While none is listed, the home page hides the Writing section
// and nav entries, and the route sits in the private folder app/(site)/[locale]/_writing because
// output: 'export' rejects an empty generateStaticParams. Listing a post again means renaming
// that folder back to `writing`.
export const writingPosts: Record<WritingId, WritingPostDefinition> = {
  'this-site': { Component: ThisSite, meta: thisSiteMeta as WritingPostMeta, listed: false },
  'multi-tenant-saas': {
    Component: MultiTenantSaas,
    meta: multiTenantMeta as WritingPostMeta,
    listed: false,
  },
  'agent-orchestration': {
    Component: AgentOrchestration,
    meta: agentMeta as WritingPostMeta,
    listed: false,
  },
  'blue-green': { Component: BlueGreen, meta: blueGreenMeta as WritingPostMeta, listed: false },
};

/** Posts exported as pages and shown in lists, JSON-LD and the sitemap, newest first. */
export const listedWritingIds = resume.writingIds
  .filter((id) => writingPosts[id].listed !== false)
  .sort((a, b) => writingPosts[b].meta.date.localeCompare(writingPosts[a].meta.date));

export function isWritingSlug(slug: string): slug is WritingId {
  return slug in writingPosts;
}
