import { leggi } from "./query";

export const chatDi = async (utente: string) => (await leggi(utente)).telegramChat;
