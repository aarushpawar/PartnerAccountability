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
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold text-purple-600">
              Partner Accountability
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">{session.username}</span>
              <span className="text-purple-600 font-bold">{session.points} pts</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-purple-600 hover:text-purple-700 mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">My Partners</h1>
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
                  className="bg-white p-6 rounded-lg shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{partner.username}</h3>
                      <p className="text-gray-600">Points: {partner.points}</p>
                    </div>
                    <Link
                      href={`/partners/${partnerId}`}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                    >
                      View Partnership
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-blue-700">
              You don't have any partners yet. Add your first partner below!
            </p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Add a Partner</h2>
          <AddPartnerForm currentUserId={session.id} />
        </div>
      </div>
    </div>
  );
}
