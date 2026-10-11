
import { useEffect, type PropsWithChildren } from "react";
import { socket } from "@/lib/socket";

export function SocketProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.disconnect();
    };
  }, []);

  return children;
}
