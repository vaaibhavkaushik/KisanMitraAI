import { motion } from "framer-motion";
import { Leaf, Sprout, Sun, Tractor, Wheat } from "lucide-react";

export function FarmScene() {
  return (
    <div className="w-full h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50 dark:from-blue-950 dark:to-green-950 relative flex items-center justify-center">
      {/* Animated Sun */}
      <motion.div
        className="absolute top-8 right-8"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <Sun className="h-12 w-12 text-yellow-400" />
      </motion.div>

      {/* Floating Crops */}
      <motion.div
        className="absolute left-16 top-24"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Wheat className="h-16 w-16 text-yellow-600" />
      </motion.div>

      <motion.div
        className="absolute right-20 top-32"
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sprout className="h-14 w-14 text-green-500" />
      </motion.div>

      <motion.div
        className="absolute left-24 bottom-20"
        animate={{ 
          y: [-5, 5, -5],
          rotate: [-5, 5, -5] 
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Leaf className="h-12 w-12 text-green-400" />
      </motion.div>

      {/* Central Tractor */}
      <motion.div
        className="flex items-center justify-center"
        animate={{ 
          x: [-20, 20, -20],
          y: [-5, 5, -5]
        }}
        transition={{ 
          x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <Tractor className="h-20 w-20 text-red-600" />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-300 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Ground Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-green-300 to-green-400 dark:from-green-800 dark:to-green-700 opacity-30" />
    </div>
  );
}