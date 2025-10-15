import { Brain, FileText, Image, Mic, Search, Sparkles, Shield, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LandingPageProps {
  onNavigateToUser: () => void;
}

export default function LandingPage({ onNavigateToUser }: LandingPageProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: FileText,
      title: 'Multimodal Ingestion',
      description: 'Upload PDFs, DOCX, images, or audio files for unified semantic search',
    },
    {
      icon: Search,
      title: 'Semantic Retrieval',
      description: 'Find relevant information across all formats with AI-powered understanding',
    },
    {
      icon: Sparkles,
      title: 'LLM-Powered Answers',
      description: 'Get grounded, contextual responses backed by your uploaded sources',
    },
    {
      icon: Shield,
      title: 'Citation & Transparency',
      description: 'Every answer includes numbered citations linking back to source documents',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      <div className="relative z-10">
        <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-cyan-400 animate-pulse-slow" />
            <span className="text-xl font-bold text-glow">Multi-Modal-RAG</span>
          </div>
          <button
            onClick={onNavigateToUser}
            className="px-6 py-2 rounded-full glass-morphism border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 text-sm font-medium"
          >
            Launch App
          </button>
        </nav>

        <section className="container mx-auto px-6 py-20 md:py-32 text-center">
          <div className="fade-in">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 blur-3xl opacity-50 bg-gradient-to-r from-cyan-500 to-emerald-500 animate-pulse-slow" />
              <Brain className="w-32 h-32 md:w-40 md:h-40 text-cyan-400 animate-float relative z-10" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Search Anything, Anywhere, Offline.
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
              Upload PDFs, docs, images, or voice files — let your local AI understand it all.
            </p>

            <button
              onClick={onNavigateToUser}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 neon-glow"
            >
              <span className="relative z-10 flex items-center gap-2">
                Try Demo
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
              </span>
            </button>
          </div>
        </section>

        <section className="container mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-glow">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-morphism rounded-2xl p-6 hover:scale-105 transition-all duration-300 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 flex items-center justify-center mb-4 neon-glow">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-cyan-300">
                  {feature.title}
                </h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-6 py-20">
          <div className="glass-morphism rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience Offline AI Intelligence
              </h2>
              <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                Process sensitive documents locally. No cloud required. Your data stays with you.
              </p>
              <button
                onClick={onNavigateToUser}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 neon-glow-green"
              >
                Get Started Now
              </button>
            </div>
          </div>
        </section>

        <footer className="container mx-auto px-6 py-12 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Brain className="w-6 h-6 text-cyan-400" />
              <span className="font-semibold">Multi-Modal-RAG</span>
            </div>
            <p className="text-slate-400 text-sm">
              Team - Blue Fusion
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                Contact
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                About
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
