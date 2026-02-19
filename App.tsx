@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-miro-black text-miro-white font-body antialiased;
  }
  
  ::selection {
    @apply bg-miro-gold/30 text-miro-white;
  }
  
  ::-webkit-scrollbar {
    @apply w-1.5;
  }
  ::-webkit-scrollbar-track {
    @apply bg-miro-black;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-miro-gray-dark rounded-full;
  }
}

@layer components {
  .btn-gold {
    @apply bg-miro-gold text-miro-black font-semibold px-8 py-3.5 rounded-lg
           hover:bg-miro-gold-light transition-all duration-300
           active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed;
  }
  .btn-outline {
    @apply border border-miro-gold/40 text-miro-gold px-8 py-3.5 rounded-lg
           hover:bg-miro-gold/10 transition-all duration-300 active:scale-[0.97];
  }
  .btn-ghost {
    @apply text-miro-gray hover:text-miro-white px-6 py-3 rounded-lg
           transition-colors duration-200;
  }
  .card-dark {
    @apply bg-miro-card border border-white/[0.06] rounded-2xl;
  }
  .input-dark {
    @apply w-full bg-miro-dark border border-white/10 rounded-lg px-4 py-3
           text-miro-white placeholder:text-miro-gray/60
           focus:border-miro-gold/50 focus:ring-1 focus:ring-miro-gold/20
           outline-none transition-all duration-200;
  }
  .gold-glow {
    box-shadow: 0 0 40px rgba(201, 168, 108, 0.15), 0 0 80px rgba(201, 168, 108, 0.05);
  }
}
