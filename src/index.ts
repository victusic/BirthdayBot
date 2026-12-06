import "dotenv/config";
import { newsletersPattern } from "./actions/newsletersPattern";
import { startPreview } from "./actions/start";
import { handleListenLogic } from "./logic/textListeners";
import { handleSwitchLogic } from "./logic/textLogic";

const { Telegraf, ContextMessageUpdate } = require("telegraf");
const { telegramToken, adminId } = require("../configurate/telegram");
const schedule = require("node-schedule");

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

const bot = new Telegraf(telegramToken);

bot.catch((error: unknown, ctx: typeof ContextMessageUpdate) => {
  console.error(`Error while handling update ${ctx.update?.update_id}:`, error);
});

const conversationState: { [key: number]: string } = {};

export function setConversationState(
  ctx: typeof ContextMessageUpdate,
  state: string,
) {
  conversationState[ctx.from?.id] = state;
}

const rebootMessage = async () => {
  await bot.telegram.sendMessage(adminId, `Перезапуск`);
};

rebootMessage().catch((error) =>
  console.error("Failed to send reboot message:", error),
);

const runNewsletters = async () => {
  try {
    await newsletersPattern();
  } catch (error) {
    console.error("Hourly newsletter failed:", error);
  }
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const job = schedule.scheduleJob("0 * * * *", runNewsletters);
//для тестов
//const job = schedule.scheduleJob("* * * * *", runNewsletters);

//старт
bot.start(async (ctx: typeof ContextMessageUpdate) => {
  setConversationState(ctx, "mainLayout");
  await startPreview(ctx);
});

handleListenLogic(bot);

bot.on("text", async (ctx: typeof ContextMessageUpdate) => {
  const userId = ctx.from?.id;
  const userText = ctx.message?.text;

  if (userId && userText) {
    {
      // eslint-disable-next-line operator-linebreak
      conversationState[userId] === undefined &&
        setConversationState(ctx, "mainLayout");
      //обработка сообщений
      handleSwitchLogic(ctx, userId, userText, conversationState);
    }
  }
});

bot.launch().catch((error: unknown) => {
  console.error("Bot polling stopped with error:", error);
  process.exit(1);
});

const shutdown = (signal: string) => {
  console.log(`Received ${signal}. Graceful shutdown...`);
  try {
    bot.stop(signal);
  } catch (error) {
    console.error("Failed to stop bot:", error);
  }
  schedule.gracefulShutdown().finally(() => process.exit(0));
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
