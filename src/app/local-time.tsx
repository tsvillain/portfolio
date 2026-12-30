"use client";

import { useEffect, useState } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

// Empty until mounted: the page is static, so a server time would be stale.
export default function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    setTime(format());
    const t = setInterval(() => setTime(format()), 10_000);
    return () => clearInterval(t);
  }, []);
  return <>{time ? `${time} for me` : "UTC+5:30"}</>;
}
