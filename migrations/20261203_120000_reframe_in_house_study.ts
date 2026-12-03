import type { MigrateUpArgs } from '@payloadcms/db-postgres'
import {
  IN_HOUSE_STUDY_OLD_SLUG,
  inHouseStudyContent,
  inHouseStudyFields,
} from '../content/case-studies/in-house-study'

// Content-only migration: reframes the HVAC study as Duncan's in-house role and
// loosens the details that identified the employer (region, exact brand count,
// fiscal years). It also moves the study to a slug without the brand count;
// next.config.ts redirects the old URL.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { docs } = await payload.find({
    collection: 'case-studies',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    req,
    where: { slug: { equals: IN_HOUSE_STUDY_OLD_SLUG } },
  })

  const study = docs[0]
  if (!study) return

  await payload.update({
    collection: 'case-studies',
    id: study.id,
    draft: false,
    overrideAccess: true,
    req,
    data: {
      ...inHouseStudyFields,
      content: await inHouseStudyContent(payload),
      _status: 'published',
    },
  })
}

// The previous wording stays in the document's version history in the admin;
// restore it from there if it is ever needed.
export async function down(): Promise<void> {}
