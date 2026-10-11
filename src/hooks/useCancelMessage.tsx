import { messagesService } from "@/lib/services/messages-service";
import { useMutation } from "@tanstack/react-query";

export const useCancelMessage = () => {
  return useMutation({
    mutationFn: messagesService.cancelMessage,
  });
};
