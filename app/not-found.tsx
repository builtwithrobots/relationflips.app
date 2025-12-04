// File: app/not-found.tsx
// Created: 2025-08-16
// Version: 2.1.3
// Last Version: 2.1.2
// RelationFlips™ - 404 Not Found Page with EliteMesh animated background
// CHANGES v2.1.3: Darker text for better contrast, animated 404 number with pulse effect

"use client";

import React from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { HeartHandshake, Home, User } from "lucide-react";
import { AnimatedBackground } from "@/components/backgrounds/AnimatedBackground";
import { motion } from "framer-motion";

/**
 * 404 Not Found Page
 * 
 * Stylish error page with coral/peach/teal branding, EliteMesh animated background,
 * smart navigation based on auth status, and session persistence via master header/footer
 */

const FOUNDATION_QUOTES = [
  // Trust - Safe, universal quotes
  { foundation: "Trust", quote: "Trust is the foundation of every meaningful relationship.", author: "Stephen Covey" },
  { foundation: "Trust", quote: "Trust yourself. You know more than you think you do.", author: "Benjamin Spock" },
  { foundation: "Trust", quote: "The best way to find out if you can trust somebody is to trust them.", author: "Ernest Hemingway" },
  
  // Communication - Professional, appropriate
  { foundation: "Communication", quote: "The single biggest problem in communication is the illusion that it has taken place.", author: "George Bernard Shaw" },
  { foundation: "Communication", quote: "To effectively communicate, we must realize that we are all different.", author: "Tony Robbins" },
  { foundation: "Communication", quote: "Good communication is the bridge between confusion and clarity.", author: "Nat Turner" },
  
  // Growth - Positive, motivational
  { foundation: "Growth", quote: "The only way to make sense out of change is to plunge into it and move with it.", author: "Alan Watts" },
  { foundation: "Growth", quote: "What we plant in contemplation, we shall reap in action.", author: "Meister Eckhart" },
  { foundation: "Growth", quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  
  // Connection - Family-friendly, universal
  { foundation: "Connection", quote: "We are all just walking each other home.", author: "Ram Dass" },
  { foundation: "Connection", quote: "The greatest gift you can give someone is your time and attention.", author: "Unknown" },
  { foundation: "Connection", quote: "Being deeply loved gives you strength, while loving deeply gives you courage.", author: "Lao Tzu" },
  
  // Joy - Light, positive content
  { foundation: "Joy", quote: "Joy is not in things; it is in us.", author: "Richard Wagner" },
  { foundation: "Joy", quote: "Find joy in the ordinary moments.", author: "Unknown" },
  { foundation: "Joy", quote: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
  
  // Wisdom - Thoughtful, appropriate
  { foundation: "Wisdom", quote: "The beginning of wisdom is the definition of terms.", author: "Socrates" },
  { foundation: "Wisdom", quote: "Wisdom is not a product of schooling but of the attempt to acquire it.", author: "Albert Einstein" },
  { foundation: "Wisdom", quote: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
  
  // Gratitude - Universally positive
  { foundation: "Gratitude", quote: "Gratitude turns what we have into enough.", author: "Unknown" },
  { foundation: "Gratitude", quote: "Appreciation is a wonderful thing.", author: "Voltaire" },
  { foundation: "Gratitude", quote: "Gratitude makes sense of our past and creates a vision for tomorrow.", author: "Melody Beattie" },
  
  // Understanding - Professional, safe
  { foundation: "Understanding", quote: "Seek first to understand, then to be understood.", author: "Stephen Covey" },
  { foundation: "Understanding", quote: "Understanding is the first step to acceptance.", author: "J.K. Rowling" },
  { foundation: "Understanding", quote: "The beginning of love is to let those we love be themselves.", author: "Thomas Merton" }
];

export default function NotFound() {
  const { isSignedIn } = useUser();
  const randomQuote = FOUNDATION_QUOTES[Math.floor(Math.random() * FOUNDATION_QUOTES.length)];

  return (
    <AnimatedBackground 
      variant="elite-mesh" 
      intensity="moderate"
      particles="subtle"
    >
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full">
          {/* Icon */}
          <div className="mb-8">
            <HeartHandshake size={80} className="text-primary-600 mx-auto mb-4" />
            
            {/* Animated 404 Number */}
            <motion.div
              className="text-8xl font-bold text-primary-600 mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut"
              }}
            >
              <motion.span
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                404
              </motion.span>
            </motion.div>
          </div>

          {/* Main Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            What the Flip!?
          </h1>
          
          <p className="text-lg text-gray-800 mb-8">
            Looks like this page took an unexpected turn. Let's get you back to building better relationships.
          </p>

          {/* Navigation Options */}
          <div className="space-y-4">
            {isSignedIn ? (
              <>
                {/* Signed In: Dashboard + Home options */}
                <div>
                  <Link href="/dashboard">
                    <button className="w-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg transform hover:scale-105 flex items-center justify-center gap-2">
                      <User size={20} />
                      Go to Dashboard
                    </button>
                  </Link>
                </div>
                <div>
                  <Link href="/">
                    <button className="w-full border-2 border-gray-400 hover:border-primary-500 hover:text-primary-600 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                      <Home size={20} />
                      Back to Home
                    </button>
                  </Link>
                </div>
              </>
            ) : (
              <div>
                {/* Signed Out: Home + Get Started */}
                <Link href="/">
                  <button className="w-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg transform hover:scale-105 flex items-center justify-center gap-2">
                    <Home size={20} />
                    Back to Home
                  </button>
                </Link>
                <p className="text-sm text-gray-700 mt-4">
                  New to RelationFlips™? Start building deeper connections today.
                </p>
              </div>
            )}
          </div>

          {/* Foundation Quote */}
          <div className="mt-12 p-4 bg-white/80 rounded-lg border border-gray-300 backdrop-blur-sm shadow-md">
            <div className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-2">
              {randomQuote.foundation}
            </div>
            <p className="text-sm text-gray-800 italic">
              "{randomQuote.quote}"
            </p>
            <p className="text-xs text-gray-700 mt-2 text-right">
              — {randomQuote.author}
            </p>
          </div>
        </div>
      </div>
    </AnimatedBackground>
  );
}
