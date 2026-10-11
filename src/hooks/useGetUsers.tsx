import { usersService } from "@/lib/services/users-service";
import { useQuery } from "@tanstack/react-query";

export const useGetUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: usersService.getUsers,
  });
};
