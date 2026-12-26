import fs from 'node:fs/promises';
import path from 'node:path';

import { CATALOG } from '@/lib/catalog';
import { getPhoto } from '@/lib/recipes';

// only the addresses built below exist, so nobody can make up versions to fill the image cache
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams(): { version: string; file: string }[] {
  return CATALOG.flatMap((entry) => {
    const photo = getPhoto(entry);
    if (!photo) {
      return [];
    }
    const [version, file] = photo.src.split('/').slice(-2);
    return [{ version, file }];
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ version: string; file: string }> }): Promise<Response> {
  const { file } = await params;
  const photo = await fs.readFile(path.join(process.cwd(), 'public/photos', path.basename(file)));
  return new Response(new Uint8Array(photo), { headers: { 'Content-Type': 'image/jpeg' } });
}
