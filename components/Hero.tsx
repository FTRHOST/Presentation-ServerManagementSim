import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Server, Database } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-terminal-bg relative overflow-hidden">
      
      {/* Background Abstract Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-terminal-cyan/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terminal-purple/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="bg-terminal-card border border-terminal-cyan/30 p-6 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.15)]">
             <Terminal className="w-20 h-20 text-terminal-cyan" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight font-mono"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-terminal-cyan via-white to-terminal-green">
            SERVER MANAGEMENT
          </span>
          <br />
          <span className="text-3xl md:text-5xl text-gray-400 mt-2 block">SIMULATOR</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 text-gray-300 mb-12"
        >
          <div className="flex items-center gap-2 bg-terminal-card/50 px-4 py-2 rounded-full border border-white/5">
            <span className="text-terminal-yellow font-bold">TUGAS AKHIR</span>
            <span className="text-gray-500">|</span>
            <span>PEMROGRAMAN DASAR</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="bg-terminal-card/80 backdrop-blur-md border border-terminal-card p-8 rounded-xl max-w-2xl mx-auto shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-xs text-terminal-cyan uppercase tracking-wider font-bold mb-1">NAMA MAHASISWA</p>
              <p className="text-xl text-white font-bold">Muhammad Fathir Al Faruq</p>
            </div>
            <div>
              <p className="text-xs text-terminal-green uppercase tracking-wider font-bold mb-1">NIM</p>
              <p className="text-xl text-white font-bold font-mono">43050250011</p>
            </div>
            <div>
              <p className="text-xs text-terminal-purple uppercase tracking-wider font-bold mb-1">PROGRAM STUDI</p>
              <p className="text-lg text-white">Teknologi Informasi</p>
            </div>
            <div>
              <p className="text-xs text-terminal-yellow uppercase tracking-wider font-bold mb-1">UNIVERSITAS</p>
              <p className="text-lg text-white">UIN Salatiga</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-12 text-sm text-gray-500 font-mono animate-pulse"
        >
          Tekan tombol "Selanjutnya" untuk memulai presentasi kode...
        </motion.div>
      </div>
    </div>
  );
};