import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { siteConfig } from "@/config/site";
import { connectToDatabase } from "@/lib/mongodb";
import { loginSchema } from "@/lib/validations/auth";
import { User } from "@/models/User";
import type { UserRole } from "@/types/next-auth";

function resolveAdminEmail(): string {
  return (
    process.env.ADMIN_EMAIL ||
    process.env.CONTACT_TO_EMAIL ||
    siteConfig.contact.email
  )
    .trim()
    .toLowerCase();
}

export function resolveUserRole(email?: string | null): UserRole {
  if (!email) return "client";
  return email.trim().toLowerCase() === resolveAdminEmail()
    ? "admin"
    : "client";
}

const googleClientId =
  process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID || "";
const googleClientSecret =
  process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET || "";

export const isGoogleAuthEnabled = Boolean(
  googleClientId && googleClientSecret
);

const providers = [
  ...(isGoogleAuthEnabled
    ? [
        Google({
          clientId: googleClientId,
          clientSecret: googleClientSecret,
          authorization: {
            params: {
              prompt: "select_account",
            },
          },
        }),
      ]
    : []),
  Credentials({
    name: "Email & Password",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(rawCredentials) {
      const parsed = loginSchema.safeParse(rawCredentials);
      if (!parsed.success) return null;

      await connectToDatabase();
      const user = await User.findOne({ email: parsed.data.email }).lean();
      if (!user || !user.passwordHash) return null;

      const isValid = await bcrypt.compare(
        parsed.data.password,
        user.passwordHash
      );
      if (!isValid) return null;

      return {
        id: String(user._id),
        name: user.name,
        email: user.email,
        image: user.image ?? null,
        role: resolveUserRole(user.email),
      };
    },
  }),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  trustHost: true,
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        if (!user.email) return false;

        await connectToDatabase();
        const normalizedEmail = user.email.trim().toLowerCase();
        const role = resolveUserRole(normalizedEmail);
        const existing = await User.findOne({ email: normalizedEmail });

        if (!existing) {
          const created = await User.create({
            name: user.name?.trim() || normalizedEmail.split("@")[0] || "Client",
            email: normalizedEmail,
            image: user.image ?? null,
            provider: "google",
            role,
          });
          user.id = String(created._id);
          user.role = role;
        } else {
          existing.name = user.name?.trim() || existing.name;
          if (user.image) existing.image = user.image;
          if (existing.provider === "credentials") {
            existing.provider = "both";
          }
          existing.role = role;
          await existing.save();

          user.id = String(existing._id);
          user.role = role;
        }
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? resolveUserRole(user.email);
      } else if (token.email && !token.role) {
        token.role = resolveUserRole(token.email);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) || token.sub || "";
        session.user.role =
          (token.role as UserRole | undefined) ??
          resolveUserRole(session.user.email);
      }
      return session;
    },
  },
});
