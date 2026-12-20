import { useSyncExternalStore } from "react";

const ONE_MINUTE = 60_000;

// Re-render once a minute, so anything that depends on the time stays right.
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, ONE_MINUTE);
  return () => clearInterval(timer);
};

// The current minute: stays the same value within a minute, so React re-renders only when it changes.
const getSnapshot = () => Math.floor(Date.now() / ONE_MINUTE);

// Pages are built ahead of time, so the server cannot know the visitor's time.
const getServerSnapshot = () => null;

// The current time, or null on the server and during the first render.
export const useCurrentMinute = () => {
  const minute = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return minute === null ? null : new Date(minute * ONE_MINUTE);
};
