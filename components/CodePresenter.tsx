import React, { useState, useEffect, useMemo, memo } from 'react';
import { presentationSteps } from '../data/presentationData';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Minimize, Maximize } from 'lucide-react';
import { Hero } from './Hero';
import { Closing } from './Closing';

// --- SYNTAX HIGHLIGHTING LOGIC ---

const TOKEN_TYPES = {
  KEYWORD: 'text-purple-400 font-bold',
  BUILTIN: 'text-cyan-400',
  STRING: 'text-green-400',
  NUMBER: 'text-orange-400',
  COMMENT: 'text-gray-500 italic',
  TYPE: 'text-yellow-400',
  NORMAL: 'text-gray-300',
  DECORATOR: 'text-yellow-400',
  OPERATOR: 'text-pink-400'
};

const KEYWORDS = new Set(["import", "from", "class", "def", "return", "if", "else", "elif", "while", "for", "in", "try", "except", "pass", "and", "or", "not", "as", "with", "global", "lambda", "True", "False", "None"]);
const BUILTINS = new Set(["print", "input", "len", "range", "int", "str", "float", "list", "dict", "set", "min", "max", "sum", "open", "type", "super", "bool"]);

// Simple Regex-based tokenizer for Python
const highlightLine = (line: string, inMultiLineStr: boolean): { nodes: React.ReactNode[], newInMultiLine: boolean } => {
  const nodes: React.ReactNode[] = [];
  let remaining = line;
  let currentInMultiLine = inMultiLineStr;

  // Helper to push text
  const pushNode = (text: string, type: string) => {
    if (!text) return;
    nodes.push(<span key={nodes.length} className={type}>{text}</span>);
  };

  while (remaining.length > 0) {
    // 1. Handle Multi-line Strings (""" or ''') continuation
    if (currentInMultiLine) {
      const endMatch = remaining.match(/"""|'''/);
      if (endMatch && endMatch.index !== undefined) {
        pushNode(remaining.substring(0, endMatch.index + 3), TOKEN_TYPES.STRING);
        remaining = remaining.substring(endMatch.index + 3);
        currentInMultiLine = false;
      } else {
        pushNode(remaining, TOKEN_TYPES.STRING);
        remaining = "";
      }
      continue;
    }

    // 2. Comments (highest priority in normal mode)
    if (remaining.startsWith('#')) {
      pushNode(remaining, TOKEN_TYPES.COMMENT);
      remaining = "";
      continue;
    }

    // 3. Multi-line String Start
    const multiMatch = remaining.match(/^("""|''')/);
    if (multiMatch) {
      // Check if it closes on same line
      const rest = remaining.substring(3);
      const closeMatch = rest.match(/"""|'''/);
      if (closeMatch && closeMatch.index !== undefined) {
        pushNode(remaining.substring(0, 3 + closeMatch.index + 3), TOKEN_TYPES.STRING);
        remaining = rest.substring(closeMatch.index + 3);
      } else {
        pushNode(remaining, TOKEN_TYPES.STRING);
        remaining = "";
        currentInMultiLine = true;
      }
      continue;
    }

    // 4. Strings (single " or ')
    const strMatch = remaining.match(/^("|')/);
    if (strMatch) {
      const quote = strMatch[0];
      // Find closing quote (ignoring escaped)
      let closeIndex = -1;
      for (let i = 1; i < remaining.length; i++) {
        if (remaining[i] === quote && remaining[i-1] !== '\\') {
          closeIndex = i;
          break;
        }
      }
      if (closeIndex !== -1) {
        pushNode(remaining.substring(0, closeIndex + 1), TOKEN_TYPES.STRING);
        remaining = remaining.substring(closeIndex + 1);
      } else {
        // Unclosed string (shouldn't happen in valid code usually)
        pushNode(remaining, TOKEN_TYPES.STRING);
        remaining = "";
      }
      continue;
    }

    // 5. Numbers
    const numMatch = remaining.match(/^\b\d+(\.\d+)?\b/);
    if (numMatch) {
      pushNode(numMatch[0], TOKEN_TYPES.NUMBER);
      remaining = remaining.substring(numMatch[0].length);
      continue;
    }

    // 6. Keywords, Builtins, Types, Identifiers
    const wordMatch = remaining.match(/^[a-zA-Z_]\w*/);
    if (wordMatch) {
      const word = wordMatch[0];
      if (KEYWORDS.has(word)) {
        pushNode(word, TOKEN_TYPES.KEYWORD);
      } else if (BUILTINS.has(word)) {
        pushNode(word, TOKEN_TYPES.BUILTIN);
      } else if (word === 'Colors' || word === 'ServerDataSet' || word === 'ServerRecord') {
        pushNode(word, TOKEN_TYPES.TYPE);
      } else {
        // Check if previous non-whitespace was 'def' or 'class'
        // This is too hard for this simple parser without full context, defaulting to Normal or Function Call
        if (remaining.length > word.length && remaining[word.length] === '(') {
            pushNode(word, TOKEN_TYPES.BUILTIN); // Style function calls like builtins
        } else {
            pushNode(word, TOKEN_TYPES.NORMAL);
        }
      }
      remaining = remaining.substring(word.length);
      continue;
    }

    // 7. Operators and Punctuation
    const opMatch = remaining.match(/^[^\w\s"']+/);
    if (opMatch) {
      pushNode(opMatch[0], TOKEN_TYPES.OPERATOR);
      remaining = remaining.substring(opMatch[0].length);
      continue;
    }

    // 8. Whitespace
    const spaceMatch = remaining.match(/^\s+/);
    if (spaceMatch) {
      pushNode(spaceMatch[0], TOKEN_TYPES.NORMAL);
      remaining = remaining.substring(spaceMatch[0].length);
      continue;
    }

    // Fallback
    pushNode(remaining[0], TOKEN_TYPES.NORMAL);
    remaining = remaining.substring(1);
  }

  return { nodes, newInMultiLine: currentInMultiLine };
};

// --- COMPONENTS ---

const HighlightedCodeBlock = memo(({ code }: { code: string }) => {
  const lines = useMemo(() => {
    const rawLines = code.split('\n');
    const processedLines = [];
    let inMultiLine = false;

    for (let line of rawLines) {
      const result = highlightLine(line, inMultiLine);
      processedLines.push(result.nodes);
      inMultiLine = result.newInMultiLine;
    }
    return processedLines;
  }, [code]);

  return (
    <div className="font-mono text-xs md:text-xs lg:text-sm leading-tight md:leading-snug">
      {lines.map((nodes, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.1,
            delay: i * 0.02, // Fast typing effect
            ease: "easeOut"
          }}
          className="flex whitespace-pre"
        >
          <span className="inline-block w-8 text-gray-700 select-none text-right mr-4">{i + 1}</span>
          <span>{nodes}</span>
        </motion.div>
      ))}
    </div>
  );
});

// Separated component to prevent Main Presenter from re-rendering on Fullscreen toggle
const FullscreenToggle = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <button 
      onClick={toggleFullscreen}
      className="p-2 bg-terminal-card border border-white/10 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors shadow-lg backdrop-blur-sm"
      title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
    >
      {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
    </button>
  );
};

export const CodePresenter: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  // Auto-fullscreen on first interaction
  useEffect(() => {
    const enableFullscreen = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((e) => {
          // Fail silently if permission denied (e.g. no user gesture yet)
          console.log("Fullscreen request failed", e);
        });
      }
      // Remove listeners after first interaction to avoid forcing it if user explicitly exits
      window.removeEventListener('click', enableFullscreen);
      window.removeEventListener('keydown', enableFullscreen);
    };

    window.addEventListener('click', enableFullscreen);
    window.addEventListener('keydown', enableFullscreen);

    return () => {
      window.removeEventListener('click', enableFullscreen);
      window.removeEventListener('keydown', enableFullscreen);
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextStep();
      if (e.key === 'ArrowLeft') prevStep();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep]);

  const nextStep = () => {
    if (currentStep < presentationSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const currentData = presentationSteps[currentStep];

  // Helper to render slide content
  const renderSlideContent = () => {
      if (currentData.type === 'hero') {
        return (
            <motion.div 
              key="hero"
              className="h-full w-full"
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
            </motion.div>
        );
      }
      
      if (currentData.type === 'closing') {
        return (
            <motion.div 
              key="closing"
              className="h-full w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Closing />
            </motion.div>
        );
      }

      return (
        <motion.div 
          key={`slide-${currentStep}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full p-4 md:p-8 flex flex-col md:flex-row gap-6 items-stretch justify-center max-w-[1600px] mx-auto"
        >
          
          {/* Left Column: Code Window (IDE Style) */}
          <div className="w-full md:w-[65%] flex flex-col bg-[#1e1e1e] rounded-lg overflow-hidden border border-gray-800 shadow-2xl relative">
            {/* IDE Header */}
            <div className="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-black">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5 mr-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                </div>
                <span className="text-xs text-gray-400 font-mono flex items-center gap-2 bg-[#1e1e1e] px-3 py-1 rounded-t-md border-t border-l border-r border-black relative -bottom-[9px]">
                  <span className="text-blue-400">🐍</span> main.py
                </span>
              </div>
              <div className="text-xs text-gray-500 font-mono">Python 3.10</div>
            </div>
            
            {/* Code Content - NO SCROLLBAR, OVERFLOW HIDDEN */}
            <div className="flex-1 p-4 overflow-hidden relative bg-[#1e1e1e]">
               {/* Line Guide (Visual only) */}
               <div className="absolute top-0 bottom-0 left-[3.5rem] w-px bg-gray-800/50 pointer-events-none"></div>
               
               {currentData.code && <HighlightedCodeBlock code={currentData.code} />}
            </div>

            {/* Status Bar */}
            <div className="bg-[#007acc] text-white text-[10px] px-3 py-1 flex justify-between items-center font-mono">
               <div className="flex gap-4">
                 <span>main</span>
                 <span>Ln {currentData.code?.split('\n').length}, Col 1</span>
               </div>
               <div className="flex gap-4">
                 <span>UTF-8</span>
                 <span>Python</span>
               </div>
            </div>
          </div>

          {/* Right Column: Explanation */}
          <div className="w-full md:w-[35%] flex flex-col justify-center">
             <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-terminal-card/40 backdrop-blur-md border border-terminal-cyan/10 p-8 rounded-xl relative shadow-xl"
             >
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-terminal-cyan to-blue-600 flex items-center justify-center shadow-lg text-white font-bold text-xl">
                     {currentStep}
                   </div>
                   <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                    {currentData.title}
                  </h2>
                </div>

                <div className="prose prose-invert prose-sm md:prose-base text-gray-300 leading-relaxed font-light">
                  {currentData.description?.split('\n').map((line, i) => {
                    // Basic formatting for bold text in description
                    const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g);
                    return (
                      <motion.p 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + (i * 0.1) }}
                        className="mb-4"
                      >
                        {parts.map((part, idx) => {
                          if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={idx} className="text-white font-bold">{part.slice(2, -2)}</strong>;
                          }
                          if (part.startsWith('`') && part.endsWith('`')) {
                            return <code key={idx} className="bg-black/30 text-terminal-yellow px-1.5 py-0.5 rounded text-xs font-mono border border-white/10">{part.slice(1, -1)}</code>;
                          }
                          return part;
                        })}
                      </motion.p>
                    )
                  })}
                </div>
             </motion.div>
          </div>

        </motion.div>
      );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-terminal-bg text-terminal-text overflow-hidden relative font-sans">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-terminal-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-terminal-cyan/5 rounded-full blur-3xl" />
      </div>

      {/* Floating Fullscreen Toggle */}
      <div className="fixed top-4 right-4 z-[100]">
        <FullscreenToggle />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative z-10 flex flex-col justify-center">
        <AnimatePresence mode="wait">
           {renderSlideContent()}
        </AnimatePresence>
      </div>

      {/* Navigation Bar */}
      <div className="h-14 bg-terminal-card border-t border-white/5 flex items-center justify-between px-6 z-50 shadow-2xl">
        <button 
          onClick={prevStep} 
          disabled={currentStep === 0}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md font-mono text-sm transition-all ${currentStep === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/5 text-gray-300'}`}
        >
          <ChevronLeft size={16} /> <span className="hidden sm:inline">KEMBALI</span>
        </button>
        
        {/* Progress Dots */}
        <div className="flex gap-2">
          {presentationSteps.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentStep(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentStep ? 'bg-terminal-cyan w-8' : 'bg-gray-700 w-1.5 hover:bg-gray-500'}`}
            />
          ))}
        </div>

        <button 
          onClick={nextStep} 
          disabled={currentStep === presentationSteps.length - 1}
          className={`flex items-center gap-2 px-5 py-1.5 rounded-md font-mono text-sm font-bold transition-all ${currentStep === presentationSteps.length - 1 ? 'opacity-30 cursor-not-allowed' : 'bg-terminal-cyan text-black hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'}`}
        >
          <span className="hidden sm:inline">SELANJUTNYA</span> <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};