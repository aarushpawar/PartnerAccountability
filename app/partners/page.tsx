import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPartnerships, getUserById, getUsers } from "@/lib/db";
import Link from "next/link";
import AddPartnerForm from "./AddPartnerForm";

export default async function PartnersPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const partnerships = getPartnerships(session.id);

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
              <span className="text-primary-400 font-bold">{session.points} pts</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-primary-400 hover:text-primary-300 mb-4 inline-flex items-center gap-2 transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-neutral-100">My Partners</h1>
        </div>

        {partnerships.length > 0 ? (
          <div className="space-y-4 mb-8">
            {partnerships.map((partnership) => {
              const partnerId =
                partnership.user_id_1 === session.id
                  ? partnership.user_id_2
                  : partnership.user_id_1;
              const partner = getUserById(partnerId);

              if (!partner) return null;

              return (
                <div
                  key={partnership.id}
                  className="card p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-100">{partner.username}</h3>
                      <p className="text-neutral-400">Points: {partner.points}</p>
                    </div>
                    <Link
                      href={`/partners/${partnerId}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="alert alert-info mb-8">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>You don't have any partners yet. Add your first partner below!</span>
          </div>
        )}

        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 text-neutral-100">Add a Partner</h2>
          <AddPartnerForm currentUserId={session.id} />
        </div>
      </div>
    </div>
  );
}
