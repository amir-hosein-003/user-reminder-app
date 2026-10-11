import z from "zod";
import { normalizeDigits } from "./utils";

export const reminderFormSchema = z.object({
  date: z.preprocess(
    (value) => (typeof value === "string" ? normalizeDigits(value) : value),
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "فرمت تاریخ باید YYYY-MM-DD باشد.")
      .refine((value) => {
        const [year, month, day] = value.split("-").map(Number);
        const date = new Date(Date.UTC(year, month - 1, day));

        return (
          date.getUTCFullYear() === year &&
          date.getUTCMonth() === month - 1 &&
          date.getUTCDate() === day
        );
      }, "تاریخ وارد شده معتبر نیست."),
  ),

  time: z.preprocess(
    (value) => (typeof value === "string" ? normalizeDigits(value) : value),
    z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "فرمت ساعت صحیح نیست"),
  ),

  message: z.string().trim().min(1, "وارد کردن پیام الزامی است."),
});
// نوع ورودی فرم
export type ReminderFormInput = z.input<typeof reminderFormSchema>;

// نوع خروجی اعتبارسنجی‌شده
export type ReminderFormField = z.output<typeof reminderFormSchema>;
