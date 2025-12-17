import { useEffect, useState } from "react";

export function useTypingPlaceholder(list: string[], enabled: boolean) {
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!enabled) {
      setTyped("");
      setChar(0);
      return;
    }

    const text = list[index];

    if (char <= text.length) {
      const t = setTimeout(() => {
        setTyped(text.slice(0, char));
        setChar((c) => c + 1);
      }, 60);

      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setIndex((i) => (i + 1) % list.length);
      setChar(0);
      setTyped("");
    }, 1500);

    return () => clearTimeout(pause);
  }, [list, enabled, index, char]);

  return typed;
}
