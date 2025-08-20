import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      const path = req.nextUrl.pathname;
      
      // Always allow access to login
      if (path === "/login") {
        return true;
      }
      
      // Must be authenticated to access other routes
      return !!token;
    },
  },
});

export const config = {
  matcher: ["/dashboard/:path*", "/login"]
};