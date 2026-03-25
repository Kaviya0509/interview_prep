import React from 'react';
import { motion } from 'framer-motion';

const AudioWave = ({ isSpeaking }) => {
  return (
    <div className="flex items-center justify-center space-x-2 h-24">
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          className="w-3 bg-blue-500 rounded-full"
          initial={{ height: 10 }}
          animate={{ height: isSpeaking ? [20, 60, 20] : 10 }}
          transition={{
            repeat: Infinity,
            duration: 0.6 + (i * 0.1),
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default AudioWave;
