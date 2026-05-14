'use client';

import dynamic from 'next/dynamic';

const Cursor = dynamic(
  () => import('@/components/ui/CustomCursor').then((m) => m.CustomCursor),
  { ssr: false },
);

export function ClientCursor() {
  return <Cursor />;
}
