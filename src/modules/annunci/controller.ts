"use server";
import { z } from "zod";
import { azione } from "@/lib/azione";
import { recenti } from "./query";

export const elencoAnnunci = azione(z.void(), (_, utente) => recenti(utente));
