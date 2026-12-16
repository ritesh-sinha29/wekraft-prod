"use client";

import { useEffect, useRef } from "react";
import { trackConversion } from "@/lib/analytics";

export function TrackSignUp() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    trackConversion("signup_started");
  }, []);

  return null;
}
