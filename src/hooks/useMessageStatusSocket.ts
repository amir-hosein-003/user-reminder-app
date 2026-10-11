import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { socket } from "@/lib/socket";
import { Message, User } from "@/lib/types";

type MessageStatus = "PENDING" | "PROCESSING" | "SENT" | "FAILED" | "CANCELLED";

type MessageStatusUpdatedEvent = {
  messageId: string;
  status: MessageStatus;
};

export const useMessageStatusSocket = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleMessageStatusUpdated = (event: MessageStatusUpdatedEvent) => {
      queryClient.setQueryData<User[]>(["users"], (oldUsers) => {
        if (!oldUsers) return oldUsers;

        return oldUsers.map((user) => ({
          ...user,
          messages: user.messages.map((message: Message) =>
            message.id === event.messageId
              ? { ...message, status: event.status }
              : message,
          ),
        }));
      });
    };

    socket.on("messages:status-updated", handleMessageStatusUpdated);

    return () => {
      socket.off("messages:status-updated", handleMessageStatusUpdated);
    };
  }, [queryClient]);
};
