import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {
  DashboardClient,
  type DashboardEnquiry,
} from "@/components/dashboard/DashboardClient";
import { connectToDatabase } from "@/lib/mongodb";
import { Enquiry } from "@/models/Enquiry";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "View and manage your project quote enquiries.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/login");
  }

  let initialEnquiries: DashboardEnquiry[] = [];

  try {
    await connectToDatabase();
    const isAdmin = session.user.role === "admin";
    const filter = isAdmin
      ? {}
      : {
          $or: [
            ...(session.user.id ? [{ userId: session.user.id }] : []),
            { email: session.user.email.toLowerCase() },
          ],
        };

    const docs = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    initialEnquiries = docs.map((doc) => ({
      id: String(doc._id),
      name: doc.name,
      phone: doc.phone,
      email: doc.email,
      businessType: doc.businessType,
      budgetRange: doc.budgetRange,
      details: doc.details,
      status: doc.status,
      createdAt: doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : new Date().toISOString(),
    }));
  } catch (error) {
    console.error("[dashboard] Failed to load enquiries:", error);
  }

  return (
    <DashboardClient
      user={{
        name: session.user.name || "Client",
        email: session.user.email,
        role: session.user.role ?? "client",
      }}
      initialEnquiries={initialEnquiries}
    />
  );
}
