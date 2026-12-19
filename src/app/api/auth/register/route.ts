import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { resolveUserRole } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { checkRateLimit } from "@/lib/rate-limit";
import { registerSchema } from "@/lib/validations/auth";
import { User } from "@/models/User";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const rateLimit = checkRateLimit(`register:${getClientIp(request)}`);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many registration attempts. Please try again in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const { name, email, password } = parsed.data;

  try {
    await connectToDatabase();
    const existing = await User.findOne({ email });
    const passwordHash = await bcrypt.hash(password, 12);
    const role = resolveUserRole(email);

    if (existing) {
      if (existing.passwordHash) {
        return NextResponse.json(
          {
            success: false,
            message: "An account with this email already exists. Please sign in.",
          },
          { status: 409 }
        );
      }

      // Allow Google-registered users to also add a password
      existing.name = name;
      existing.passwordHash = passwordHash;
      existing.provider = "both";
      existing.role = role;
      await existing.save();

      return NextResponse.json(
        {
          success: true,
          message: "Password added to your account. Signing you in...",
        },
        { status: 200 }
      );
    }

    await User.create({
      name,
      email,
      passwordHash,
      provider: "credentials",
      role,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully! Signing you in...",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/auth/register] Failed:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Could not create account right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
