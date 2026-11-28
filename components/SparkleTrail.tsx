"use client";

import { useEffect } from "react";
import { enableSparkleTrail } from "@/lib/effects";

/** Desktop-only mouse sparkle trail — cleaned up on unmount. */
export default function SparkleTrail() {
  useEffect(() => {
    const stop = enableSparkleTrail();
    return () => stop();
  }, []);
  return null;
}
