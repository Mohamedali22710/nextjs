import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { 
  handlers, // تصدير الـ handlers ككتلة واحدة أفضل
  auth, 
  signIn, 
  signOut 
} = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  // مهم جداً في Next.js 15
  trustHost: true 
});