import { messagesService } from "@/lib/services/messages-service";
import { useMutation } from "@tanstack/react-query";

export const useCreateMessage = () => {
  return useMutation({
    mutationFn: messagesService.createMessage,
  });
};
