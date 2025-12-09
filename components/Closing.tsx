import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Heart, AlertTriangle, Terminal } from 'lucide-react';

export const Closing: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-terminal-bg relative overflow-hidden text-center">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-terminal-cyan/20 to-terminal-purple/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="z-10 max-w-5xl mx-auto px-6">
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-24 h-24 bg-terminal-card border border-terminal-green/30 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.2)]"
        >
          <Heart className="w-10 h-10 text-terminal-green fill-terminal-green animate-pulse" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-mono tracking-tight"
        >
          TERIMA KASIH
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Project ini dibuat untuk memenuhi Tugas Akhir Mata Kuliah Pemrograman Dasar.
          <br />
          <span className="text-terminal-cyan font-mono mt-2 block">UIN Salatiga</span>
        </motion.p>

        {/* Buttons Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col md:flex-row items-center justify-center gap-5 flex-wrap"
        >
           {/* GitHub */}
           <a 
            href="https://github.com/FTRHOST/SERVER-MANAGEMENT-SIM" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#24292e] hover:bg-[#2f363d] text-white px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg border border-white/10 group order-2 md:order-1"
          >
            <Github className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span>GitHub Repo</span>
          </a>

          {/* Replit - RECOMMENDED */}
          <a 
            href="https://replit.com/@fathironmy3/SERVER-MANAGEMENT-SIM?v=1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative flex items-center gap-3 bg-terminal-cyan hover:bg-cyan-400 text-black px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.4)] group order-1 md:order-2"
          >
            <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm animate-bounce">
              Rekomendasi
            </span>
            <Terminal className="w-5 h-5" />
            <span>Jalankan di Replit</span>
            <ExternalLink className="w-5 h-5 opacity-70" />
          </a>

          {/* Colab - Warning */}
          <a 
            href="https://colab.research.google.com/github/FTRHOST/SERVER-MANAGEMENT-SIM/blob/main/UAS_PemroDas.ipynb" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-gray-300 px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg border border-white/5 group order-3 opacity-90 hover:opacity-100"
          >
             <img 
               src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg" 
               alt="Colab" 
               className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all"
            />
            <span>Google Colab</span>
            <AlertTriangle className="w-4 h-4 text-terminal-yellow ml-1" />
          </a>
        </motion.div>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.0 }}
           className="mt-6 text-xs text-gray-500 max-w-lg mx-auto bg-black/20 p-2 rounded border border-white/5"
        >
          <strong className="text-terminal-yellow">Catatan:</strong> Google Colab mungkin memiliki bug tampilan (flickering) karena fungsi <code>clear_output</code>. Untuk pengalaman terbaik, gunakan tombol <strong>Replit</strong> di atas.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-gray-600 font-mono text-sm"
        >
          © 2025 Muhammad Fathir Al Faruq. All Systems Operational.
        </motion.div>

      </div>
    </div>
  );
};