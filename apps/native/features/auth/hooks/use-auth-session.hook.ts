import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { authClient } from "@/lib/auth-client";

export function useAuthSession() {
  return useQuery({
    queryKey: QUERY_KEYS.auth.session,
    queryFn: () => authClient.getSession(),
  });
}
