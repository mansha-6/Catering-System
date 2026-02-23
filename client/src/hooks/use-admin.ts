import { useAuth } from "@/hooks/use-auth";

export function useIsAdmin() {
  const { user, isLoading } = useAuth();
  
  // Strict Client-Side check ensures only the authenticated admin email can access
  // This solves the issue where shared backend session (temp-user) confuses users
  const isAdmin = user?.email === "admin@gmail.com";

  return { isAdmin, isLoading };
}
