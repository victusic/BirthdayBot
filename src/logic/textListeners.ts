import { setConversationState } from "..";
import { addPeopleName } from "../actions/addPeople";
import {
  editPeopleName,
  reqDeletePeople,
  setConfiguratePeople,
  setDeletePeople,
} from "../actions/peoplesList";
import {
  configurateSettings,
  dateSettings,
  mainSettings,
  setConfigurateSettings,
  setDateSettings,
  setTimeZoneSettings,
  timeSettings,
} from "../actions/settings";

const { Telegraf, ContextMessageUpdate } = require("telegraf");

export async function handleListenLogic(bot: typeof Telegraf) {
  //блок настроек
  bot.action("Настройки", async (ctx: typeof ContextMessageUpdate) => {
    setConversationState(ctx, "settingsMain");
    await mainSettings(ctx);
  });

  //конфигурация рассылки
  bot.action(
    "Конфигурация рассылки",
    async (ctx: typeof ContextMessageUpdate) => {
      setConversationState(ctx, "settingsConfigurate");
      await configurateSettings(ctx);
    },
  );

  bot.action(
    /setСonfiguration:(\d+)/,
    async (ctx: typeof ContextMessageUpdate) => {
      const [, configurateValueId] = ctx.callbackQuery.data.split(":");
      setConversationState(ctx, "settingsMain");
      await setConfigurateSettings(ctx, configurateValueId);
    },
  );

  //дата рассылки
  bot.action("Дата рассылки", async (ctx: typeof ContextMessageUpdate) => {
    setConversationState(ctx, "settingsDate");
    await dateSettings(ctx);
  });

  bot.action(/setDate:(\d+)/, async (ctx: typeof ContextMessageUpdate) => {
    const [, dateValueId] = ctx.callbackQuery.data.split(":");
    setConversationState(ctx, "settingsMain");
    await setDateSettings(ctx, dateValueId);
  });

  //время рассылки
  bot.action("Время рассылки", async (ctx: typeof ContextMessageUpdate) => {
    setConversationState(ctx, "settingsTime");
    await timeSettings(ctx);
  });

  bot.action(/setTime:(\d+)/, async (ctx: typeof ContextMessageUpdate) => {
    const [, timeValueId] = ctx.callbackQuery.data.split(":");
    setConversationState(ctx, "settingsTimeZone");
    await setTimeZoneSettings(ctx, timeValueId);
  });

  //добавление людей
  bot.action("Добавить человека", async (ctx: typeof ContextMessageUpdate) => {
    setConversationState(ctx, "addPeopleName");
    await addPeopleName(ctx);
  });

  //выбор человека для редактирования
  bot.action(/setPeople:(\d+)/, async (ctx: typeof ContextMessageUpdate) => {
    const [, personId] = ctx.callbackQuery.data.split(":");
    setConversationState(ctx, "setConfiguratePeople");
    await setConfiguratePeople(ctx, personId);
  });

  //редактирования человека
  bot.action(
    /editPeopleName:(\d+)/,
    async (ctx: typeof ContextMessageUpdate) => {
      const [, personId] = ctx.callbackQuery.data.split(":");
      setConversationState(ctx, "editPeopleName");
      await editPeopleName(ctx, personId);
    },
  );

  //удаление человека
  bot.action(/deletePeople:(\d+)/, async (ctx: typeof ContextMessageUpdate) => {
    const [, personId] = ctx.callbackQuery.data.split(":");
    setConversationState(ctx, "setDeletePeople");
    await setDeletePeople(ctx, personId);
  });

  //запрос на удаление человека (после подтверждения)
  bot.action(
    /reqDeletePeople:(\d+)/,
    async (ctx: typeof ContextMessageUpdate) => {
      const [, personId] = ctx.callbackQuery.data.split(":");
      await reqDeletePeople(ctx, personId);
    },
  );
}
