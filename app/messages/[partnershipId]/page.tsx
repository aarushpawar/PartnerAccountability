import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPartnershipById, getUserById, getMessages } from "@/lib/db";
import Link from "next/link";
import MessageList from "./MessageList";

export default async function MessagesPage({
  params,
}: {
  params: Promise<{ partnershipId: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login");
  }

  const { partnershipId } = await params;
  const partnershipIdNum = parseInt(partnershipId);

  const partnership = getPartnershipById(partnershipIdNum);
  if (!partnership || partnership.status !== 'accepted' ||
      ![partnership.user_id_1, partnership.user_id_2].includes(session.id)) redirect('/partners');

  const messages = getMessages(partnershipIdNum);

  const partnerId = partnership.user_id_1 === session.id ? partnership.user_id_2 : partnership.user_id_1;
  const partnerName = getUserById(partnerId)?.username || 'Partner';

  return (
    <div className="min-h-screen bg-neutral-950">
      <nav className="bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">
                Accountability
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-neutral-400">{session.username}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            href="/partners"
            className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Partners
          </Link>
          <h1 className="text-3xl font-bold text-neutral-100">Messages with {partnerName}</h1>
        </div>

        <MessageList
          partnershipId={partnershipIdNum}
          currentUserId={session.id}
          initialMessages={messages}
        />
      </div>
    </div>
  );
}
