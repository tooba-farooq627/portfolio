export interface Stage { id: string; title: string; description: string; modality?: string; icon?: string }
export interface SystemView { id: string; title: string; status: string; stages: Stage[] }
export const systems: SystemView[] = [
  {
    id: 'catalog', title: 'Catalog pipeline',
    status: 'Collector architecture and implementation · standalone deployment validation is a separate step.',
    stages: [
      { id: 'sources', title: 'Product sources', description: 'Gather source-backed product identities and specifications across supported categories. Preserve provenance and explicit configurations; keep ambiguous identities unresolved.' },
      { id: 'collector', title: 'Standalone collector', description: 'Collect product evidence outside the application runtime. The API-based collector separates collection from backend database access, with checkpoints for continuation and retries.' },
      { id: 'api', title: 'Backend APIs', description: 'Read catalog context and submit normalized evidence through dedicated backend APIs. The backend owns database access; collector access does not grant catalog approval authority.' },
      { id: 'evidence', title: 'Review evidence', description: 'Keep observations and request receipts available for comparison and review. Replaying accepted requests does not duplicate evidence, and evidence imports do not create live catalog entries.' },
      { id: 'approval', title: 'Human approval', description: 'Keep collection and publication separate. An authorized reviewer inspects product identity, mappings and evidence before approving an eligible change.' },
      { id: 'catalog', title: 'Published catalog', description: 'Apply approved changes through backend validation and publication. The approval path updates the serving catalog after review.' },
    ],
  },
  {
    id: 'review', title: 'Review & approval',
    status: 'Review and publication workflow · image review applies where the intake includes images.',
    stages: [
      { id: 'evidence', title: 'Collected evidence', description: 'Retain source observations and explicit configurations for a reviewer. Keep proposed information distinct from the live catalog.' },
      { id: 'comparison', title: 'Catalog comparison', description: 'Compare incoming identities and specifications with the catalog, surfacing existing, new or changed information for review.' },
      { id: 'mapping', title: 'Field mapping', description: 'Map evidence to the correct category, brand, model and configuration. Incomplete or ambiguous mappings stay unresolved rather than being guessed.' },
      { id: 'images', title: 'Image review', description: 'For intake paths that include images, check identity, configuration and color separately. The API-only collector does not itself create image jobs or publish artwork.' },
      { id: 'decision', title: 'Human decision', description: 'An authorized reviewer makes an explicit decision after inspecting the evidence and mappings. Reviewer controls remain separate from collector access.' },
      { id: 'update', title: 'Validated update', description: 'Revalidate the catalog and review state before committing an approved update. Preserve rollback and safe request replay when work fails or is retried.' },
    ],
  },
  {
    id: 'delivery', title: 'Delivery workflow',
    status: 'Documented staging release workflow · the standalone collector has a separate release path.',
    stages: [
      { id: 'code', title: 'Code change', description: 'Develop and review a scoped backend change before it enters the staging release path. Keep application changes and the standalone collector package distinguishable.' },
      { id: 'checks', title: 'Checks & tests', description: 'Run automated checks and tests before release, so application behavior and database-related changes can be assessed together.' },
      { id: 'build', title: 'Container build', description: 'Build the application image from the checked revision, keeping the release artifact tied to reviewed source.' },
      { id: 'staging', title: 'Staging release', description: 'Apply required migrations and deploy the staging backend through its release workflow. This application release is separate from standalone Lambda deployment.' },
      { id: 'readiness', title: 'Readiness check', description: 'Check the released API’s readiness and expected revision before calling a release healthy. These documented checks describe the release process, rather than current environment health.' },
    ],
  },
];
