"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Addis_Ababa",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// Re-render on the next minute boundary, then every minute.
function subscribe(onChange: () => void) {
  let interval: ReturnType<typeof setInterval>;
  const timeout = setTimeout(
    () => {
      onChange();
      interval = setInterval(onChange, 60_000);
    },
    60_000 - (Date.now() % 60_000),
  );
  return () => {
    clearTimeout(timeout);
    clearInterval(interval);
  };
}

// Current time in Addis Ababa, so visitors in other time zones can see when
// I'm working. The page is prerendered, so the time only appears in the browser.
export default function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(Date.now()),
    () => null,
  );

  return (
    <span>
      Addis Ababa
      {time && (
        <>
          {" · "}
          <time className="font-mono text-[0.8125rem]">{time}</time>
        </>
      )}
    </span>
  );
}
