import { api } from "../axios";

export const usersService = {
  createUser: async (data: any) => {
    const res = await api.post("/users", data);
    return res.data;
  },
  getUsers: async () => {
    const res = await api.get("/users");
    return res.data;
  },
};
