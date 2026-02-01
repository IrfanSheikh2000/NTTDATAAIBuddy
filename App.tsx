
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { OnboardingStage, Message, MessageImage } from './types';
import { buddyService } from './services/geminiService';
import { MOCK_USER } from './constants';

const App: React.FC = () => {
  const [stage, setStage] = useState<OnboardingStage>(MOCK_USER.stage);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi ${MOCK_USER.name}! Welcome to the **Data & AI** practice. I'm your aXet.flows New Starter AI Buddy! 👋\n\nI'm here to guide you through your first 90 days. We'll explore policies, check your mandatory training, and track your IT equipment together.\n\nI see you're on **Day 1**. What can I help you with first? You can even upload an image if you need me to edit or process it!`,
      timestamp: new Date(),
      nodesTriggered: ['GenerativeAI Node', 'UI Node']
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSendMessage = useCallback(async (text: string, image?: MessageImage) => {
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text || (image ? "Processing image edit..." : ""),
      timestamp: new Date(),
      image: image,
      nodesTriggered: image ? ['UI Node (Image Upload)'] : ['UI Node']
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    let result;
    if (image) {
      // Use image editing specialized model
      result = await buddyService.editImage(text || "Enhance this image", image.data, image.mimeType);
    } else {
      // Use standard chat model
      result = await buddyService.sendMessage(text);
    }

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: result.text,
      timestamp: new Date(),
      image: (result as any).image,
      nodesTriggered: result.nodesTriggered
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  }, []);

  // Update logic when stage changes via sidebar
  useEffect(() => {
    const stageLabels = {
        day1: 'Day 1',
        week1: 'Week 1',
        month1: 'Month 1+'
    };
    console.log(`Switched to journey stage: ${stageLabels[stage]}`);
  }, [stage]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900 text-white flex items-center px-4 z-50">
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg">
          <i className="fas fa-bars text-xl"></i>
        </button>
        <span className="ml-4 font-bold tracking-tight">aXet AI Buddy</span>
        <div className="ml-auto w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">
           NT
        </div>
      </div>

      <Sidebar 
        currentStage={stage} 
        setStage={setStage} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main className="flex-1 flex flex-col pt-16 lg:pt-0">
        <ChatWindow 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          currentStage={stage}
          isTyping={isTyping}
        />
      </main>

      {/* Logic Overlay - 7-Layer Architecture Visualizer (Overlay) */}
      <div className="hidden xl:flex fixed bottom-24 right-8 flex-col gap-2 pointer-events-none">
          <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl w-64 transform transition-transform hover:scale-105 pointer-events-auto">
             <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Active Core Engine</h3>
             </div>
             <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 font-medium">Session Control</span>
                    <span className="text-green-600 font-bold uppercase">Ready</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 font-medium">Worker Layer</span>
                    <span className="text-blue-600 font-bold uppercase">Idle</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 font-medium">Image Edit Node</span>
                    <span className="text-purple-600 font-bold uppercase">Ready</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-500 font-medium">Governance Audit</span>
                    <span className="text-slate-800 font-bold uppercase">Locked</span>
                </div>
             </div>
          </div>
      </div>
    </div>
  );
};

export default App;
