import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';

export default async function NotesFilterPage({
  params,
}: {

  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params; 
  const tag = slug?.[0] ?? 'All';

  const qc = new QueryClient();
  const page = 1;
  const perPage = 12;
  const search = '';

  await qc.prefetchQuery({
    queryKey: ['notes', page, search, tag],
    queryFn: () => fetchNotes({ page, perPage, search, tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(qc)}>
      {}
      <NotesClient initialPage={page} initialSearch={search} initialTag={tag} />
    </HydrationBoundary>
  );
}
