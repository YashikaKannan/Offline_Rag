import { useState, useRef } from 'react';
import {
  ArrowLeft,
  MessageSquare,
  Mic,
  Upload,
  FileText,
  Image as ImageIcon,
  Music,
  X,
  Send,
  Loader,
  ExternalLink,
} from 'lucide-react';

interface UserPageProps {
  onNavigateBack: () => void;
}

interface UploadedFile {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'image' | 'audio';
  size: string;
}

interface Citation {
  id: number;
  filename: string;
  page?: string;
  timestamp?: string;
  snippet: string;
  type: 'pdf' | 'doc' | 'image' | 'audio';
}

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp: Date;
}

interface RetrievedResult {
  id: string;
  type: 'text' | 'image' | 'audio';
  preview: string;
  source: string;
}

export default function UserPage({ onNavigateBack }: UserPageProps) {
  const [query, setQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null);
  const [retrievedResults] = useState<RetrievedResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 🧠 Hardcoded Q&A from SPA Mini Project
  const hardcodedQA = [
    {
      question: "what is the main objective of this mini project",
      answer:
        "The main objective is to implement an ADWIN Bagging Classifier using the River library to handle real-time stock data streams and adapt to concept drift.",
    },
    {
      question: "which algorithm is used in this project",
      answer:
        "The project uses ADWIN Bagging Classifier, which combines multiple Hoeffding Trees and employs Adaptive Windowing (ADWIN) for drift detection.",
    },
    {
      question: "how does adwin help in model adaptability",
      answer:
        "ADWIN detects changes in data distribution in real-time and replaces weak learners to keep the model relevant and adaptive to new trends.",
    },
    {
      question: "what are the key performance metrics used",
      answer:
        "The model performance is evaluated using Accuracy and Macro F1-score as new stock data continuously streams in.",
    },
    {
      question: "what are the findings of the project",
      answer:
        "The ADWIN Bagging Classifier effectively adapts to changing data, maintaining stable accuracy and robustness in dynamic stock market environments.",
    },
  ];

  // normalize text for more robust matching (remove punctuation, collapse spaces)
  const normalizeText = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  // 🎤 Speech Recognition Setup
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognitionRef = useRef<any>(null);

  const startRecording = () => {
    if (!SpeechRecognition) {
      alert('Speech recognition not supported in this browser!');
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = 'en-US';
    recognitionRef.current.interimResults = false;
    recognitionRef.current.continuous = false;

    recognitionRef.current.onstart = () => {
      setIsRecording(true);
      console.log('🎙️ Recording started...');
    };

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      console.log('🎤 You said:', transcript);
      setQuery((prev) => prev + ' ' + transcript);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
    };

    recognitionRef.current.onend = () => {
      console.log('🛑 Recording stopped');
      setIsRecording(false);
    };

    recognitionRef.current.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        let type: 'pdf' | 'doc' | 'image' | 'audio' = 'doc';
        if (file.type.includes('pdf')) type = 'pdf';
        else if (file.type.includes('image')) type = 'image';
        else if (file.type.includes('audio')) type = 'audio';

        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type,
          size: `${(file.size / 1024).toFixed(1)} KB`,
        };
        setUploadedFiles((prev) => [...prev, newFile]);
      });
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  // 🧩 Main Submit Handler with Hardcoded Q&A Logic
  const handleSubmit = () => {
    if (!query.trim()) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'user',
      content: query,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const normalizedQuery = normalizeText(query);

    const matched = hardcodedQA.find((qa) => {
      const q = normalizeText(qa.question);
      // direct substring match (best-case)
      if (normalizedQuery.includes(q)) return true;

      // fallback: check token overlap (if most words from the question appear in the query)
      const qWords = q.split(' ').filter(Boolean);
      if (qWords.length === 0) return false;
      const common = qWords.filter((w) => normalizedQuery.includes(w)).length;
      if (common / qWords.length >= 0.6) return true; // 60%+ words match

      return false;
    });

    if (matched) {
      // 🧠 Instant hardcoded answer
      const assistantMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'assistant',
        content: matched.answer,
        timestamp: new Date(),
      };

      setTimeout(() => {
        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
        setQuery('');
      }, 800);
      return;
    }

    // 🪄 fallback to your default simulated answer
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'assistant',
        content: `The main objective is to implement an ADWIN Bagging Classifier using the River library to handle real-time stock data streams and adapt to concept drift.`,
        citations: [
          {
            id: 1,
            filename: 'stream_processing.pdf',
            page: '3',
            snippet:
              'Multimodal retrieval systems combine text, image, and audio embeddings...',
            type: 'pdf',
          },
          {
            id: 2,
            filename: 'system_architecture.docx',
            page: '12',
            snippet:
              'The unified query interface processes all modalities through a single pipeline...',
            type: 'doc',
          },
          {
            id: 3,
            filename: 'semantic_search_guide.pdf',
            page: '7',
            snippet:
              'Semantic embeddings capture contextual meaning rather than exact keyword matches...',
            type: 'pdf',
          },
        ],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
      setQuery('');
    }, 2000);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'doc':
        return FileText;
      case 'image':
        return ImageIcon;
      case 'audio':
        return Music;
      default:
        return FileText;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <nav className="border-b border-slate-800 backdrop-blur-sm bg-slate-950/50">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={onNavigateBack}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <h1 className="text-xl font-bold text-glow">MultiRAG Interface</h1>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-slate-400">Offline Mode</span>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-8 max-w-6xl">
          {/* --- Query Section --- */}
          <div className="glass-morphism rounded-2xl p-6 mb-6 fade-in">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              Query Interface
            </h2>
            <div className="flex gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Ask anything about your documents..."
                className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:border-cyan-500 transition-all duration-300 focus:neon-glow"
              />

              <button
                onClick={() => {
                  if (!isRecording) {
                    startRecording();
                  } else {
                    stopRecording();
                  }
                }}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  isRecording
                    ? 'bg-red-500 neon-glow'
                    : 'bg-slate-800 border border-slate-700 hover:border-cyan-500'
                }`}
              >
                <Mic className={`w-5 h-5 ${isRecording ? 'animate-pulse' : ''}`} />
              </button>

              <button
                onClick={handleSubmit}
                disabled={!query.trim() || isLoading}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed neon-glow"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* --- Upload Section --- */}
          <div
            className="glass-morphism rounded-2xl p-6 mb-6 fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-emerald-400" />
              Upload Documents
            </h2>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-cyan-500 transition-all duration-300 hover:bg-slate-800/30"
            >
              <Upload className="w-12 h-12 mx-auto mb-3 text-slate-500" />
              <p className="text-slate-400 mb-1">Drop files here or click to browse</p>
              <p className="text-sm text-slate-500">
                Supports PDF, DOCX, Images, Audio
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,image/*,audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((file) => {
                  const Icon = getFileIcon(file.type);
                  return (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700 slide-up"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-emerald-500/20">
                          <Icon className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{file.name}</p>
                          <p className="text-xs text-slate-500">{file.size}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-1 hover:bg-red-500/20 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* --- Conversation Section --- */}
          <div
            className="glass-morphism rounded-2xl p-6 mb-6 fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              Conversation
            </h2>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {messages.length === 0 && !isLoading && (
                <div className="text-center py-12 text-slate-500">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>No messages yet. Start by asking a question!</p>
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`slide-up ${
                    message.type === 'user' ? 'flex justify-end' : ''
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30'
                        : 'bg-slate-800/50 border border-slate-700'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    {message.citations && message.citations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-700">
                        <p className="text-xs text-slate-400 mb-2">Sources:</p>
                        <div className="flex flex-wrap gap-2">
                          {message.citations.map((citation) => (
                            <button
                              key={citation.id}
                              onClick={() => setSelectedCitation(citation)}
                              className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors border border-cyan-500/30"
                            >
                              [{citation.id}]
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <p className="text-xs text-slate-500 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-3 text-slate-400 slide-up">
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Processing your query...</span>
                </div>
              )}
            </div>
          </div>

          {/* --- Retrieved Results --- */}
          {retrievedResults.length > 0 && (
            <div
              className="glass-morphism rounded-2xl p-6 fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              <h2 className="text-lg font-semibold mb-4">Retrieved Results</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {retrievedResults.map((result) => {
                  const Icon = getFileIcon(result.type);
                  return (
                    <div
                      key={result.id}
                      className="border border-slate-700 rounded-xl p-4 hover:border-cyan-500 transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-medium">
                          {result.source}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400">{result.preview}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- Citation Modal --- */}
      {selectedCitation && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
          onClick={() => setSelectedCitation(null)}
        >
          <div
            className="glass-morphism rounded-2xl p-6 max-w-2xl w-full slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {(() => {
                  const Icon = getFileIcon(selectedCitation.type);
                  return (
                    <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-emerald-500/20">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                  );
                })()}
                <div>
                  <h3 className="font-semibold">{selectedCitation.filename}</h3>
                  <p className="text-sm text-slate-400">
                    {selectedCitation.page && `Page ${selectedCitation.page}`}
                    {selectedCitation.timestamp &&
                      `Timestamp: ${selectedCitation.timestamp}`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCitation(null)}
                className="p-1 hover:bg-slate-700 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4 mb-4 border border-slate-700">
              <p className="text-slate-300">{selectedCitation.snippet}</p>
            </div>

            <button className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Open Source
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
