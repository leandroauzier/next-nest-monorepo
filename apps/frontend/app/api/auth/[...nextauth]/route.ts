import NextAuth from "next-auth";
import { authOptions } from "@frontend/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
