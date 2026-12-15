import type { Metadata } from 'next';

import AccountPage from '@/components/AccountPage';
import { PLACE_BY_ID } from '@/data/tunisiaData';
import { loadPhotos } from '@/lib/photos';

type Params = { params: Promise<{ lang: string }> };

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AccountRoute({ params }: Params) {
  await params;
  // The photo of the sign-in panel: the salt lake, from the place's own photos.
  const place = PLACE_BY_ID['chott-el-jerid'];
  const photos = place ? await loadPhotos([place]).catch(() => ({})) : {};
  const photo = (photos as Record<string, { src: string }[]>)['chott-el-jerid']?.[0]?.src;
  return <AccountPage photo={photo} />;
}
