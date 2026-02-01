
import React, { useState, useRef, useEffect } from 'react';
import { Message, QuickReplyTile, OnboardingStage, MessageImage } from '../types';
import { QUICK_REPLY_TILES } from '../constants';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (text: string, image?: MessageImage) => void;
  currentStage: OnboardingStage;
  isTyping: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, currentStage, isTyping }) => {
  const [inputValue, setInputValue] = useState('');
  const [selectedImage, setSelectedImage] = useState<MessageImage | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() || selectedImage) {
      onSendMessage(inputValue, selectedImage || undefined);
      setInputValue('');
      setSelectedImage(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage({
          data: reader.result as string,
          mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredTiles = QUICK_REPLY_TILES.filter(t => t.stage === currentStage);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-200 rounded-full blur-3xl opacity-40 -ml-20 -mb-20"></div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6 chat-scroll relative z-10">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] lg:max-w-[70%] ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none' : 'bg-white shadow-sm border border-slate-100 rounded-2xl rounded-tl-none text-slate-700'} p-4`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter">New Starter AI Buddy</span>
                  <span className="text-[10px] text-slate-400">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              )}
              
              {msg.image && (
                <div className="mb-3 rounded-lg overflow-hidden border border-slate-200/20 shadow-sm">
                  <img src={msg.image.data} alt="Attached content" className="max-w-full h-auto object-cover" />
                </div>
              )}
              
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
              
              {msg.nodesTriggered && msg.nodesTriggered.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {msg.nodesTriggered.map((node, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.5 rounded border font-mono ${msg.role === 'user' ? 'bg-white/10 text-white border-white/20' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                      <i className="fas fa-microchip mr-1 text-[8px]"></i>{node}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white shadow-sm border border-slate-100 rounded-2xl rounded-tl-none p-4 flex gap-1 items-center">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 lg:p-6 bg-white border-t border-slate-200 relative z-20">
        <div className="max-w-4xl mx-auto space-y-4">
          {selectedImage && (
            <div className="relative inline-block group">
              <img src={selectedImage.data} alt="Upload preview" className="w-20 h-20 object-cover rounded-xl border-2 border-blue-500 shadow-md" />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:bg-red-600 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-2">
            {filteredTiles.map((tile) => (
              <button
                key={tile.id}
                onClick={() => onSendMessage(tile.prompt)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 border border-slate-200 rounded-full text-xs font-medium text-slate-600 transition-all active:scale-95"
              >
                <i className={`fas ${tile.icon} text-xs`}></i>
                {tile.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 items-end">
            <div className="flex-1 flex flex-col gap-2">
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={selectedImage ? "Describe the edit (e.g. 'add a retro filter')..." : "Ask your Buddy or upload an image to edit..."}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${selectedImage ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                  title="Upload Image for Editing"
                >
                  <i className="fas fa-image"></i>
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={(!inputValue.trim() && !selectedImage) || isTyping}
              className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors active:scale-95 shadow-lg shadow-blue-600/20"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
          <div className="flex justify-center gap-4">
             <p className="text-[10px] text-slate-400 flex items-center gap-1">
                <i className="fas fa-shield-halved"></i> 
                aXet Governance: Audit Log Active
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
