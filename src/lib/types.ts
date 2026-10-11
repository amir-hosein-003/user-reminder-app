export type User = {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  phone: string;
  email: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
};

export type Message = {
  id: string;
  user: User;
  message: string;
  scheduledAt: Date;
  status: string;
  sentAt: Date | null;
  failureReason: string | null;
  createdAt: Date;
  updatedAt: Date;
};
