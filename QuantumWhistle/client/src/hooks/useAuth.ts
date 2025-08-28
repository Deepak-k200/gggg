import { useQuery } from "@tanstack/react-query";

export interface User {
  id: string;
  username: string;
  email: string;
  userType: "citizen" | "agency";
  firstName?: string;
  lastName?: string;
  agencyName?: string;
}

export function useAuth() {
  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    refetchOnWindowFocus: false,
  });

  return {
    user: user as User | undefined,
    isLoading,
    isAuthenticated: !!user && !error,
    isCitizen: user?.userType === "citizen",
    isAgency: user?.userType === "agency",
  };
}