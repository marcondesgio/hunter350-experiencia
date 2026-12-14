"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LANG, DICT, type Dict, type Lang } from "@/lib/i18n";

type LangValue = { lang: Lang; t: Dict; setLang: (l: Lang) => void };

export const LangContext = createContext<LangValue>({ lang: DEFAULT_LANG, t: DICT[DEFAULT_LANG], setLang: () => {} });

export const useLang = () => useContext(LangContext);
