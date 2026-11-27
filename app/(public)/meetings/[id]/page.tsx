import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import MeetingDetail from '@/components/meeting-detail';
import { SacramentMeeting } from '@/lib/types';
import { getDatabaseUrl } from '@/lib/url';
import { deleteMeeting } from '@/lib/actions';
import { auth } from '@/auth';

// This handles local machines or live Vercel domains cleanly on every request
const baseUrl = getDatabaseUrl();

export const instant = false;

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const rawId = resolvedParams.id;

  try {
    const response = await fetch(`${baseUrl}/api/meetings/${rawId}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        title: 'Meeting Not Found',
      };
    }

    const data = await response.json();
    const meeting: SacramentMeeting = data.meeting ?? data;

    const formattedDate = new Date(meeting.date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });

    const title = `${formattedDate} Program`;
    const description = `Sacrament meeting agenda for ${formattedDate}, presided by ${meeting.presiding} and conducted by ${meeting.conducting}.`;

    return {
      title, // Uses your root layout template: "November 29, 2026 Program | Sacrament Meeting Planner"
      description,
      openGraph: {
        title,
        description,
        images: ['/hero-church.jpg'],
      },
    };
  } catch {
    return {
      title: 'Sacrament Meeting Program',
    };
  }
}

export default async function MeetingDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const rawId = resolvedParams.id;

  // 1. Declare state tracking variables outside the block scope
  let meeting: SacramentMeeting | null = null;
  let isFetchError = false;
  let isNotFoundError = false;

  try {
    const response = await fetch(`${baseUrl}/api/meetings/${rawId}`, { cache: 'no-store' });

    // Check standard route response statuses
    if (response.status === 404 || response.status === 400) {
      isNotFoundError = true;
    } else if (!response.ok) {
      throw new Error('API Failure');
    } else {
      const data = await response.json();
      meeting = data.meeting ?? data;
    }
  } catch (error) {
    console.error('Detail page retrieval error:', error);
    isFetchError = true;
  }

  // 2. Render all fallback conditions and native hooks OUTSIDE of the try/catch context block
  if (isFetchError) {
    return <div className="text-center py-6 text-red-500">Error loading meeting details from API.</div>;
  }

  if (isNotFoundError || !meeting) {
    notFound();
  }

  // 3. Render default success layout
  return (
    <div className="space-y-6 max-w-2xl mx-auto font-sans pb-12">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <Suspense
          fallback={
            <Link
              href="/"
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              ← Back to Home
            </Link>
          }
        >
          <BackNavLink />
        </Suspense>

        <div className="flex items-center gap-2">
          <Link
            href={`/meetings/${meeting.id}/print`}
            className="bg-slate-950 text-white font-medium text-xs rounded-xl px-4 py-2 hover:bg-slate-800"
          >
            🖨️ Open Print View
          </Link>

          <Suspense fallback={null}>
            <MeetingAdminActions meetingId={Number(meeting.id)} />
          </Suspense>
        </div>
      </div>

      <MeetingDetail meeting={meeting} />
    </div>
  );
}

async function MeetingAdminActions({ meetingId }: { meetingId: number }) {
  const session = await auth();
  if (!session?.user) return null; // Regular members only see Open Print View

  const deleteMeetingWithId = deleteMeeting.bind(null, meetingId);

  return (
    <>
      <Link
        href={`/meetings/${meetingId}/edit`}
        className="bg-slate-100 text-slate-800 font-medium text-xs rounded-xl px-4 py-2 hover:bg-slate-200 border border-slate-200"
      >
        ✏️ Edit
      </Link>

      <form action={deleteMeetingWithId}>
        <button
          type="submit"
          className="bg-red-50 text-red-600 font-medium text-xs rounded-xl px-4 py-2 hover:bg-red-100 border border-red-200 cursor-pointer"
        >
          🗑️ Delete
        </button>
      </form>
    </>
  );
}

async function BackNavLink() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <Link
      href={isLoggedIn ? '/meetings' : '/'}
      className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1"
    >
      {isLoggedIn ? '← Back to Agendas' : '← Back to Home'}
    </Link>
  );
}
