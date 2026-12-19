import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Enquiry } from "@/models/Enquiry";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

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

    const items = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({
      success: true,
      role: session.user.role,
      enquiries: items.map((doc) => ({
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
      })),
    });
  } catch (error) {
    console.error("[api/enquiries] Fetch failed:", error);
    return NextResponse.json(
      { success: false, message: "Could not load enquiries." },
      { status: 500 }
    );
  }
}
