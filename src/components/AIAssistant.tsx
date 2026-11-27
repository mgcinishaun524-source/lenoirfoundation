import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Mic, MicOff, Volume2 } from 'lucide-react';
import { lenoirKnowledge } from '../data/lenoirKnowledge';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hi! I'm the LeNoir Foundation assistant. Ask me about our work in the UK, Uganda, Zimbabwe and India, how to get involved, or how to reach us.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Generate comprehensive AI response using knowledge base  
  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message === '') {
      return `Hello! I'm your LeNoir Foundation assistant. I can tell you everything about our work bridging the digital divide.\n\nTry asking me:\n• What is your mission?\n• Tell me about TypeSpark Africa\n• How can I donate?\n• Where do you work?\n• Who is the founder?`;
    }
    
    const k = lenoirKnowledge;

    // Mission and about queries
    if (message.includes('mission') || message.includes('what do you do') || message.includes('what is lenoir') || message.includes('tell me about lenoir')) {
      return `${k.mission.statement}\n\nWe're a ${k.charity.registration}, founded in ${k.charity.founded}, working across the UK, Uganda, Zimbabwe and India.\n\n• ${k.impact.raised}\n• ${k.impact.teachersTrained}\n• ${k.impact.libraries}`;
    }

    // TypeSpark and Africa queries
    if (message.includes('typespark') || message.includes('africa') || message.includes('zimbabwe') || message.includes('uganda') || message.includes('india') || message.includes('schools') || message.includes('librar')) {
      return `${k.programmes.typespark.name}: ${k.programmes.typespark.description}\n\nWhere we work:\n• Uganda: ${k.footprint.uganda}\n• Zimbabwe: ${k.footprint.zimbabwe}\n• India: ${k.footprint.india}\n\n${k.impact.teachersTrained}.`;
    }

    // UK queries
    if (message.includes('uk') || message.includes('luton') || message.includes('tower hamlets') || message.includes('newham') || message.includes('london') || message.includes('refugee') || message.includes('asylum') || message.includes('england')) {
      const hub = k.programmes.eastLondonHub;
      return `In the UK we work in ${k.footprint.uk}.\n\n${hub.name}: ${hub.description}\n\nWhat the hub offers:\n${hub.offers.map(o => `• ${o}`).join('\n')}`;
    }

    // Donation queries
    if (message.includes('donate') || message.includes('give') || message.includes('money') || message.includes('fund') || message.includes('support financially')) {
      return `Thank you for thinking of us. ${k.involvement.donate}\n\nCompanies: ${k.involvement.partner}\n\nYou can give through the Donate page on this website.`;
    }

    // Volunteer queries
    if (message.includes('volunteer') || message.includes('help') || message.includes('work with you') || message.includes('get involved')) {
      return `We'd love to have you. ${k.involvement.volunteer}\n\nGet in touch at ${k.charity.email} and tell us how you'd like to help.`;
    }

    // Statistics and impact
    if (message.includes('impact') || message.includes('numbers') || message.includes('statistics') || message.includes('how many') || message.includes('stats') || message.includes('award')) {
      return `Our impact so far:\n\n• ${k.impact.raised}\n• ${k.impact.teachersTrained}\n• ${k.impact.libraries}\n• Work across ${k.footprint.countries} countries: the UK, Uganda, Zimbabwe and India\n\nRecognition: ${k.impact.award}.`;
    }

    // Founder queries
    if (message.includes('founder') || message.includes('james') || message.includes('jay') || message.includes('mawaka') || message.includes('who started') || message.includes('ceo')) {
      return `${k.founder.name} is our ${k.founder.role}. ${k.founder.summary}\n\n${k.charity.origin}`;
    }

    // Location and contact queries
    if (message.includes('where') || message.includes('location') || message.includes('office') || message.includes('contact') || message.includes('address') || message.includes('email')) {
      return `You can reach us at:\n\nEmail: ${k.charity.email}\nPost: ${k.charity.address}\n\nWe work in the UK (${k.footprint.uk}), Uganda, Zimbabwe and India.`;
    }

    // Partnership and corporate
    if (message.includes('partner') || message.includes('corporate') || message.includes('business') || message.includes('collaborate')) {
      return `${k.involvement.partner}\n\nWe're part of:\n${k.memberships.map(m => `• ${m}`).join('\n')}\n\nEmail ${k.charity.email} to talk about working together.`;
    }

    // Training and curriculum
    if (message.includes('training') || message.includes('curriculum') || message.includes('learn') || message.includes('teach') || message.includes('skills') || message.includes('course')) {
      const hub = k.programmes.eastLondonHub;
      return `We teach digital skills in three ways:\n\n• TypeSpark: ${k.programmes.typespark.description}\n• Teacher training: ${k.impact.teachersTrained}\n• ${hub.name}: ${hub.offers[0]} for refugees and asylum seekers`;
    }

    // Safeguarding
    if (message.includes('safe') || message.includes('dbs') || message.includes('insurance') || message.includes('policy')) {
      return k.safeguarding;
    }

    // Catch-all with helpful suggestions
    return `Sorry, I didn't quite catch that.\n\nI can tell you about:\n\n• What LeNoir does and our impact\n• TypeSpark and our work in Uganda, Zimbabwe and India\n• Our UK work, including the Newham hub\n• Donating, volunteering and partnerships\n• Our founder, James Jay Mawaka\n• How to contact us\n\nTry asking: "What is your mission?" or "How can I volunteer?"`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    
    // Simulate typing delay
    setTimeout(() => {
      const response = generateResponse(inputMessage);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-terracotta hover:bg-terracotta-deep text-cream p-4 rounded-full shadow-lg hover:shadow-xl transition duration-300 animate-pulse"
          aria-label="Open AI Assistant"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-cream rounded-2xl shadow-2xl border border-cream-deep flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-terracotta text-cream p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cream/20 rounded-full flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm">LeNoir AI Assistant</h3>
                <p className="text-xs opacity-90">LeNoir Foundation</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-cream/80 hover:text-cream transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    message.type === 'user'
                      ? 'bg-terracotta text-cream'
                      : 'bg-cream-deep text-brown'
                  }`}
                >
                  <div className="whitespace-pre-line">{message.content}</div>
                  <div className={`text-xs mt-1 opacity-70 ${
                    message.type === 'user' ? 'text-cream/70' : 'text-brown-soft'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-cream-deep p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-brown-soft rounded-full motion-safe:animate-pulse"></div>
                    <div className="w-2 h-2 bg-brown-soft rounded-full motion-safe:animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-brown-soft rounded-full motion-safe:animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-cream-deep">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about LeNoir Foundation..."
                  className="w-full p-3 pr-12 border border-cream-deep rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent text-sm max-h-20"
                  rows={1}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-terracotta hover:bg-terracotta-deep disabled:opacity-50 disabled:cursor-not-allowed text-cream p-3 rounded-xl transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}