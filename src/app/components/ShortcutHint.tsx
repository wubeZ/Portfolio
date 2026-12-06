"use client";

import { useSyncExternalStore } from "react";
import { OPEN_COMMAND_MENU } from "./CommandMenu";

const subscribe = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform);

// Shows the command menu's shortcut, and opens the menu when clicked. Only on
// screens with a mouse and a keyboard, where the shortcut is useful.
export default function ShortcutHint() {
  const mac = useSyncExternalStore(subscribe, isMac, () => true);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
      aria-label="Open the command menu"
      title="Search the site and jump to anything"
      className="mr-1 hidden items-center rounded-md border border-line px-2 py-1 font-mono text-xs text-muted transition-colors hover:border-ink hover:text-ink [@media(pointer:fine)]:lg:inline-flex"
    >
      <kbd className="font-mono">{mac ? "⌘" : "Ctrl "}K</kbd>
    </button>
  );
}
