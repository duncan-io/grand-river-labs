import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from '@payloadcms/richtext-lexical'
import type { Payload } from 'payload'

/**
 * The in-house case study, shared by the migration that seeded it and the one
 * that reframed it. Keep it loose on identifying details: no region, no exact
 * brand count, no fiscal years, and framed as Duncan's in-house role rather
 * than a Grand River Labs client.
 */
export const IN_HOUSE_STUDY_SLUG = 'multi-brand-home-services-sites'

/** Slug the study was first published under; next.config.ts redirects it. */
export const IN_HOUSE_STUDY_OLD_SLUG = '38-hvac-brand-sites'

const TITLE = 'Organic leads up 78% across 35+ home services brand sites'

export const inHouseStudyFields = {
  title: TITLE,
  slug: IN_HOUSE_STUDY_SLUG,
  excerpt:
    "In my in-house role, I lead digital for a multi-brand home services platform with more than 35 local brands. Over one year, organic leads grew 78% year over year. Not a client project: it's the job I do every day, and where the playbook I bring to clients comes from.",
  clientLabel: 'In-house role · Multi-brand home services platform · 35+ brands',
  resultStat: '+78%',
  resultLabel: 'Organic leads, year over year',
  resultDetail: 'From my in-house role, not a client engagement.',
  metaTitle: TITLE,
  metaDescription:
    'How organic leads grew 78% year over year across 35+ home services brand websites, from my in-house role leading digital for a multi-brand platform.',
}

export async function inHouseStudyContent(payload: Payload) {
  const markdown = readFileSync(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      'multi-brand-home-services-sites.md',
    ),
    'utf8',
  )
  const editorConfig = await editorConfigFactory.default({
    config: payload.config,
  })
  return convertMarkdownToLexical({ editorConfig, markdown })
}
