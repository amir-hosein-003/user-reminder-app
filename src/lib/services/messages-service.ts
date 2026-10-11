import { api } from "../axios";

export const messagesService = {
  createMessage: async (data: any) => {
    const res = await api.post("/messages", data);
    return res.data;
  },
  getUserMessages: async (userId: string) => {
    const res = await api.get(`/messages/${userId}`);
    return res.data;
  },
  cancelMessage: async (messageId: string) => {
    const res = await api.delete(`/messages/${messageId}`);
    return res.data;
  },
};
