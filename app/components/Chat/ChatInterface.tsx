'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Upload, Loader2, Paperclip } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { ChatMessage } from '../../types';
import { cn } from '../../lib/utils';

interface ChatInterfaceProps {
  onEventCreated?: () => void;
}

export function ChatInterface({ onEventCreated }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (message: ChatMessage) => {
    setMessages(prev => [...prev, message]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    addMessage(userMessage);
    const currentInput = input;
    setInput('');
    setIsProcessing(true);

    try {
      // Simulate AI response (replace with actual API call)
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I understand you want to: "${currentInput}". This feature will be implemented to interact with your calendar events.`,
          timestamp: new Date(),
        };
        addMessage(assistantMessage);
        setIsProcessing(false);
        onEventCreated?.();
      }, 1000);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request.',
        timestamp: new Date(),
      };
      addMessage(errorMessage);
      setIsProcessing(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    if (isProcessing) return;

    // Check if file type is supported
    const supportedTypes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'application/pdf',
      'text/plain', 'message/rfc822', 'application/mbox'
    ];
    
    const isSupported = supportedTypes.includes(file.type) || 
                       file.name.endsWith('.eml') || 
                       file.name.endsWith('.msg');

    if (!isSupported) {
      addMessage({
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Please upload an image (JPG, PNG, GIF, WebP), PDF, or email file (.eml, .msg).',
        timestamp: new Date(),
        type: 'text',
      });
      return;
    }

    const fileTypeLabel = file.type.startsWith('image/') ? 'image' : 
                         file.type === 'application/pdf' ? 'PDF' : 'email';

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: `Uploaded a ${fileTypeLabel} file: ${file.name}`,
      timestamp: new Date(),
      type: 'image-processed',
      metadata: { 
        imageUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        fileName: file.name,
        fileType: file.type
      },
    };

    addMessage(userMessage);
    setIsProcessing(true);

    // Simulate file processing
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've processed your ${fileTypeLabel} file. File processing and event extraction will be implemented to automatically add events to your calendar.`,
        timestamp: new Date(),
        type: 'image-processed',
      };
      addMessage(assistantMessage);
      setIsProcessing(false);
      onEventCreated?.();
    }, 2000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    const supportedFile = files.find(file => {
      const supportedTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'image/webp',
        'application/pdf',
        'text/plain', 'message/rfc822', 'application/mbox'
      ];
      return supportedTypes.includes(file.type) || 
             file.name.endsWith('.eml') || 
             file.name.endsWith('.msg');
    });
    
    if (supportedFile) {
      handleFileUpload(supportedFile);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/80 rounded-xl border border-slate-800/60 overflow-hidden">
      {/* Chat Header */}
      <div className="p-3 sm:p-4 border-b border-slate-800/60">
        <h3 className="font-semibold text-white text-sm sm:text-base">Calendar Assistant</h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          <span className="hidden sm:inline">Ask me to manage your calendar or upload files</span>
          <span className="sm:hidden">Manage your calendar</span>
        </p>
      </div>

      {/* Messages */}
      <div 
        className={cn(
          "flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 min-h-[300px] sm:min-h-[400px]",
          dragActive && "bg-blue-900/20 border-2 border-dashed border-blue-500"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {messages.length === 0 && (
          <div className="text-center text-slate-400">
            <p className="text-white">Hello! I'm Scythe 💀</p>
            <p className="text-xs sm:text-sm mt-2">
              <span className="hidden sm:inline">Ask me anything about your calendar</span>
              <span className="sm:hidden">Ask about your calendar</span>
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex',
              message.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            <div className={cn(
              'max-w-[90%] sm:max-w-[85%] rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm',
              message.role === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900 text-slate-100 border border-slate-800'
            )}>
              {message.metadata?.imageUrl && (
                <img
                  src={message.metadata.imageUrl}
                  alt="Uploaded file"
                  className="w-full max-w-xs rounded mb-2"
                />
              )}
              <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
              {message.type && message.type !== 'text' && (
                <div className="mt-2 flex items-center text-xs opacity-75">
                  {message.type === 'event-created' && '✅ Event created'}
                  {message.type === 'image-processed' && '📄 File processed'}
                </div>
              )}
            </div>
          </div>
        ))}

        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-100 border border-slate-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 flex items-center text-xs sm:text-sm">
              <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin mr-2" />
              Processing...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 sm:p-4 border-t border-slate-700/50">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
            placeholder="Ask about your calendar..."
            disabled={isProcessing}
            className="flex-1 bg-slate-900/40 border-slate-600 text-white placeholder-slate-400 text-sm h-11 sm:h-10"
          />
          
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            title="Upload file"
            className="border-slate-600 hover:bg-slate-700 h-9 w-9 sm:h-10 sm:w-10"
          >
            <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>
          
          <Button 
            type="submit" 
            disabled={!input.trim() || isProcessing}
            className="h-9 sm:h-10 px-3 sm:px-4"
          >
            {isProcessing ? (
              <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
            ) : (
              <Send className="h-3 w-3 sm:h-4 sm:w-4" />
            )}
          </Button>
        </form>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf,.eml,.msg,text/plain,message/rfc822,application/mbox"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
    </div>
  );
}
