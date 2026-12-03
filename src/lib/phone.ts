"use client";
import { useEffect, useState } from "react";
import { decodePhone } from "./phone-code";

/** V prohlížeči: kód → číslo. Před načtením (a pro roboty) vrací null. */
export function usePhone(code: string): string | null {
  const [phone, setPhone] = useState<string | null>(null);
  useEffect(() => setPhone(decodePhone(code) || null), [code]);
  return phone;
}

/** Zástupný text, dokud se číslo nenačte. */
export const PHONE_PLACEHOLDER = "+420 ••• ••• •••";
