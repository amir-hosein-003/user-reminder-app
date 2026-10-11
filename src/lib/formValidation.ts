import { z } from "zod";

export const addUserSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { message: "وارد کردن نام الزامی است." })
    .min(3, { message: "نام باید حداقل ۳ کاراکتر باشد." }),

  lastName: z
    .string()
    .trim()
    .min(1, { message: "وارد کردن نام خانوادگی الزامی است." })
    .min(3, { message: "نام خانوادگی باید حداقل ۳ کاراکتر باشد." }),

  birthDate: z
    .string()
    .trim()
    .min(1, { message: "وارد کردن تاریخ تولد الزامی است." }),

  phone: z
    .string()
    .trim()
    .min(1, { message: "وارد کردن شماره موبایل الزامی است." })
    .regex(/^09\d{9}$/, {
      message: "شماره موبایل باید یک شماره معتبر ایرانی باشد.",
    }),

  email: z
    .string()
    .trim()
    .min(1, { message: "وارد کردن ایمیل الزامی است." })
    .email({ message: "لطفاً یک ایمیل معتبر وارد کنید." }),
});

export type AddUserFormFields = z.infer<typeof addUserSchema>;
