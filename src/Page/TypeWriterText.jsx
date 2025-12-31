import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 300); 
    return () => clearInterval(interval); 
  }, [text]);

  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="text-9xl font-bold text-white uppercase"
    >
      {displayedText}
    </motion.h1>
  );
};

export default TypewriterText;