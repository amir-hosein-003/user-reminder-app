
import { io } from "socket.io-client";

const socketURL = process.env.EXPO_PUBLIC_API_URL;

if (!socketURL) {
  throw new Error("EXPO_PUBLIC_API_URL is not configured.");
}

export const socket = io(socketURL, {
  autoConnect: false,
  transports: ["websocket"],
});
