"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    // Uses a free, no-auth visit counter API (countapi.xyz-style).
    // Falls back to a static display if the network call fails (e.g. offline build preview).
    const namespace = "purushotham-bj-portfolio";
    const key = "visits";

    fetch(`https://api.countapi.xyz/hit/${namespace}/${key}`)
      .then((res) => res.json())
      .then((data) => setCount(data.value))
      .catch(() => setCount(null));
  }, []);

  if (count === null) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-8 left-8 z-40 glass rounded-full px-4 py-2 flex items-center gap-2 text-xs text-muted hidden md:flex"
    >
      <Eye size={14} className="text-secondary" />
      <span className="font-mono">{count.toLocaleString()} visits</span>
    </motion.div>
  );
}
