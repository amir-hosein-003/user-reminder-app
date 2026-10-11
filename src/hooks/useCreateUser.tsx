import { useMutation } from "@tanstack/react-query";
import { usersService } from "@/lib/services/users-service";

export const useCreateUser = () => {
  return useMutation({
    mutationFn: usersService.createUser,
  });
};
