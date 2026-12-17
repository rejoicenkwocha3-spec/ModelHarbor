import { models } from '@/data/models';
export const dynamic = 'force-static';
export function GET() {
  return Response.json({ object: 'list', data: models.map((m) => ({ id: m.slug, object: 'model', owned_by: m.provider, category: m.category, pricing: { input_per_1m: m.input, output_per_1m: m.output, cached_per_1m: m.cached ?? null } })) });
}
