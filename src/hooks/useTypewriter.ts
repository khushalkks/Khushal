import { useState, useEffect } from "react";

export function useTypewriter(words: string[], speed = 75, pause = 2000): string {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = words[wi];
    let t: ReturnType<typeof setTimeout>;

    if (!del && ci < cur.length) {
      t = setTimeout(() => setCi((c) => c + 1), speed);
    } else if (!del) {
      t = setTimeout(() => setDel(true), pause);
    } else if (del && ci > 0) {
      t = setTimeout(() => setCi((c) => c - 1), Math.floor(speed / 2));
    } else {
      setDel(false);
      setWi((w) => (w + 1) % words.length);
    }

    setDisplay(cur.slice(0, ci));
    return () => clearTimeout(t);
  }, [ci, del, wi, words, speed, pause]);

  return display;
}
