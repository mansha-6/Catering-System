import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useIsAdmin() {
  const { data, isLoading } = useQuery({
    queryKey: [api.admin.check.path],
    queryFn: async () => {
      const res = await fetch(api.admin.check.path, { credentials: "include" });
      if (!res.ok) return { isAdmin: false };
      return api.admin.check.responses[200].parse(await res.json());
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return { isAdmin: data?.isAdmin ?? false, isLoading };
}
