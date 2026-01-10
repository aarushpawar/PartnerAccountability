import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  getPartnerships,
  getUserById,
  getAllUserPartnershipPoints,
} from "@/lib/db";
import Link from "next/link";
import PartnersClient from "./PartnersClient";

export default async function PartnersPage() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const partnerships = getPartnerships(session.id);
  const partnershipPoints = getAllUserPartnershipPoints(session.id);

  // Enrich partnerships with partner details and points
  const enrichedPartnerships = partnerships.map((partnership) => {
    const isUser1 = partnership.user_id_1 === session.id;
    const partnerId = isUser1 ? partnership.user_id_2 : partnership.user_id_1;
    const partner = getUserById(partnerId);
    const points = partnershipPoints.find(
      (p) => p.partnership_id === partnership.id
    );

    return {
      id: partnership.id,
      partner: {
        id: partnerId,
        username: partner?.username || "Unknown",
        email: partner?.email || "",
      },
      myPoints: points?.points || 0,
      status: partnership.status,
    };
  });

  return <PartnersClient session={session} partnerships={enrichedPartnerships} />;
}
