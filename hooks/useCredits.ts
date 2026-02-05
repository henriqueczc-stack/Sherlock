"use client";

import { useState } from "react";

const MAX_CREDITS = 15;
const STORAGE_KEY = "hustly_credits";
const DATE_KEY = "hustly_credits_date";

function getInitialCredits(): number {
  if (typeof window === "undefined") return MAX_CREDITS;
  
  const today = new Date().toDateString();
  const lastDate = localStorage.getItem(DATE_KEY);
  
  if (lastDate !== today) {
    // New day, reset credits
    localStorage.setItem(STORAGE_KEY, MAX_CREDITS.toString());
    localStorage.setItem(DATE_KEY, today);
    return MAX_CREDITS;
  } else {
    // Same day, load saved credits
    const savedCredits = localStorage.getItem(STORAGE_KEY);
    return savedCredits ? parseInt(savedCredits, 10) : MAX_CREDITS;
  }
}

export function useCredits() {
  const [credits, setCredits] = useState(getInitialCredits);
  const [maxCredits] = useState(MAX_CREDITS);

  const consumeCredit = (): boolean => {
    if (credits <= 0) {
      alert("❌ Você não tem créditos suficientes. Seus créditos serão renovados amanhã.");
      return false;
    }

    const newCredits = credits - 1;
    setCredits(newCredits);
    localStorage.setItem(STORAGE_KEY, newCredits.toString());
    return true;
  };

  const hasCredits = (): boolean => {
    return credits > 0;
  };

  return {
    credits,
    maxCredits,
    consumeCredit,
    hasCredits,
  };
}
