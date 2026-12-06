import { requireEnv } from "./env";

export const telegramToken = requireEnv("TELEGRAM_TOKEN");
export const adminId = requireEnv("ADMIN_ID");
