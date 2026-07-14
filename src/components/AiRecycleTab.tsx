import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Image as ImageIcon, Camera, Trash2, ArrowRight, User, HelpCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiRecycleTabProps {
  chatHistory: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
  onAddPoints: (amount: number, reason: string) => void;
}

// Pre-defined sample items for users to simulate camera capture instantly
const SAMPLE_RECYCLABLES = [
  {
    name: '투명 삼다수 페트병',
    desc: '투명하고 깨끗한 생수병',
    image: 'https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=300',
    prompt: '투명 생수 페트병입니다. 올바른 배출 방법과 재질을 상세히 알려주세요.'
  },
  {
    name: '김치 국물 묻은 배달용기',
    desc: '배달 엽떡/엽기떡볶이 빨간 플라스틱 용기',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300',
    prompt: '배달 용기인데 고추기름/빨간 양념이 배어있습니다. 이것도 플라스틱으로 재활용 가능한가요?'
  },
  {
    name: '배달 플라스틱 일회용 스푼',
    desc: '검은색/흰색 배달 플라스틱 숟가락',
    image: 'https://images.unsplash.com/photo-1595341595378-fcb5a198c62c?auto=format&fit=crop&q=80&w=300',
    prompt: '배달 올 때 동봉되는 작고 검은 플라스틱 숟가락은 어떻게 분리배출해야 하나요?'
  },
  {
    name: '우유 팩 / 종이팩',
    desc: '씻어서 펼쳐놓은 우유 종이팩',
    image: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?auto=format&fit=crop&q=80&w=300',
    prompt: '씻어서 말린 우유팩입니다. 일반 종이류 수거함에 같이 버리면 되나요?'
  }
];

const SUGGESTED_QUESTIONS = [
  '컵라면 용기는 재활용 되나요?',
  '플라스틱 뚜껑과 몸통을 따로 버려야 하나요?',
  '택배 상자의 테이프와 운송장은 어떡하죠?',
  '스마트 수거함에 넣으면 왜 포인트가 더 많나요?'
];

export default function AiRecycleTab({ chatHistory, onAddMessage, onAddPoints }: AiRecycleTabProps) {
  const [userInput, setUserInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Convert File to Base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger file selection
  const triggerFileSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Simulate instant camera capture from samples
  const handleSelectSample = (sample: typeof SAMPLE_RECYCLABLES[0]) => {
    setSelectedImage(sample.image);
    setUserInput(sample.prompt);
  };

  // Scroll to bottom helper
  const scrollToBottom = () => {
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Call API Express server Gemini endpoint
  const handleSend = async (textToSend?: string) => {
    const queryText = textToSend || userInput;
    if (!queryText && !selectedImage) return;

    // Build the user chat message structure
    const userMsgId = `msg-user-${Date.now()}`;
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text: queryText || "이 물건의 분리배출 방법 분석",
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      imageUrl: selectedImage || undefined
    };

    onAddMessage(newUserMsg);
    setUserInput('');
    const tempImage = selectedImage; // save reference
    setSelectedImage(null); // clear input preview
    setLoading(true);
    scrollToBottom();

    try {
      // Format chat history to send to server
      const serverHistory = chatHistory.slice(-6).map((msg) => ({
        role: msg.role,
        text: msg.text
      }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: queryText,
          history: serverHistory,
          imageBase64: tempImage || undefined,
          mimeType: tempImage ? (tempImage.startsWith('data:image/png') ? 'image/png' : 'image/jpeg') : undefined
        })
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Add Gemini response message
      const modelMsg: ChatMessage = {
        id: `msg-model-${Date.now()}`,
        role: 'model',
        text: data.text,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };

      onAddMessage(modelMsg);
      
      // Award points for using AI 분리배출!
      onAddPoints(30, 'AI 분리배출 가이드 확인 보너스 💚');

    } catch (err: any) {
      console.error('API call error:', err);
      // Fallback model message in case API fails / no key configured
      const modelErrorMsg: ChatMessage = {
        id: `msg-model-error-${Date.now()}`,
        role: 'model',
        text: `죄송합니다. AI를 연결하는 중 오류가 발생했습니다. 😢\n\n**기본 분리수거 규칙:**\n* **플라스틱**: 내용물을 비우고 물로 깨끗이 헹군 뒤, 상표 라벨스티커를 꼭 떼어내고 압축하여 배출해주세요.\n* **음식물이 심하게 물든 용기**: 재활용이 불가능하므로 **일반 종량제 봉투**에 버리셔야 합니다.\n* 스마트 수거함을 활용해 QR코드를 스캔하시면 상시 포인트를 얻으실 수 있습니다!`,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(modelErrorMsg);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  const clearChat = () => {
    onAddMessage({
      id: `welcome-${Date.now()}`,
      role: 'model',
      text: '안녕하세요! 친환경 지킴이 AI 비서 **에코지니(Eco Genie)** 입니다. 💚\n\n분리배출하고 싶은 물건의 사진을 전송하거나 궁금한 질문을 남겨주세요. 재질 분석부터 분리배출 규칙까지 명쾌하게 알려드릴게요!',
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      
      {/* Header section with Clear option */}
      <div className="bg-emerald-50/50 px-4 py-2 rounded-2xl border border-emerald-100/40 flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-emerald-800">
          <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span className="text-xs font-bold font-sans">에코지니 AI 가이드</span>
        </div>
        <button 
          onClick={clearChat}
          className="text-[10px] text-gray-500 hover:text-emerald-700 font-semibold flex items-center gap-0.5 hover:underline"
        >
          <RefreshCw className="w-3 h-3" /> 대화 초기화
        </button>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-grow overflow-y-auto space-y-4 px-1 py-2 scrollbar-none">
        {chatHistory.map((msg) => {
          const isModel = msg.role === 'model';
          return (
            <div 
              key={msg.id} 
              className={`flex items-start gap-2.5 ${isModel ? 'justify-start' : 'justify-end'}`}
            >
              {isModel && (
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow shadow-emerald-700/20 flex-shrink-0">
                  EJ
                </div>
              )}
              
              <div className="max-w-[78%] flex flex-col space-y-1">
                {/* Sent Image if any */}
                {msg.imageUrl && (
                  <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm max-w-[200px]">
                    <img referrerPolicy="no-referrer" src={msg.imageUrl} alt="Recycle Target" className="w-full object-cover max-h-32" />
                  </div>
                )}
                
                {/* Message text bubble */}
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-sm border ${
                  isModel 
                    ? 'bg-white text-gray-800 border-gray-100 rounded-tl-none' 
                    : 'bg-emerald-600 text-white border-emerald-700 rounded-tr-none font-medium'
                }`}>
                  {msg.text}
                </div>
                
                {/* Timestamp */}
                <span className="text-[9px] text-gray-400 self-end font-sans px-1">
                  {msg.timestamp}
                </span>
              </div>

              {!isModel && (
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Spinner bubble */}
        {loading && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs animate-bounce">
              EJ
            </div>
            <div className="p-3.5 bg-gray-50 text-gray-500 rounded-2xl rounded-tl-none border border-gray-100 flex items-center gap-2 text-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>에코지니가 이미지를 해독하고 재활용 등급을 채점하고 있어요...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested quick clicks if chat has few messages */}
      {chatHistory.length <= 2 && !selectedImage && (
        <div className="space-y-2 py-2">
          {/* Sample camera mock list */}
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-emerald-600" /> 모바일 카메라 대용 가상 물건 찍기 (원클릭 추천)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SAMPLE_RECYCLABLES.map((sample) => (
                <button
                  key={sample.name}
                  onClick={() => handleSelectSample(sample)}
                  className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-gray-100 hover:border-emerald-200 text-left hover:bg-emerald-50/10 active:scale-95 transition-all"
                >
                  <img referrerPolicy="no-referrer" src={sample.image} alt={sample.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-gray-800 truncate">{sample.name}</p>
                    <p className="text-[8px] text-gray-400 truncate">{sample.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Questions suggestion */}
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600" /> 추천 질문 키워드
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setUserInput(q);
                    handleSend(q);
                  }}
                  className="text-[10px] text-emerald-800 bg-emerald-50/40 hover:bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chat input controls */}
      <div className="bg-white p-2.5 border border-gray-100 rounded-3xl shadow-[0_-4px_16px_rgba(0,0,0,0.02)] space-y-2 flex-shrink-0">
        
        {/* Selected Image preview inside input */}
        {selectedImage && (
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center gap-2.5">
              <img referrerPolicy="no-referrer" src={selectedImage} alt="selected" className="w-10 h-10 rounded-lg object-cover border border-white shadow-sm" />
              <div className="text-[10px]">
                <p className="font-bold text-gray-800">분석할 대상 이미지 선택됨</p>
                <p className="text-gray-400 font-light font-mono">가상 분리배출 테스트 대기 중</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedImage(null)}
              className="text-gray-400 hover:text-rose-500 p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-1.5">
          {/* Custom invisible file uploader */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={triggerFileSelect}
            className="p-2.5 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-emerald-700 border border-gray-100 rounded-full transition-colors active:scale-95"
            title="사진 첨부"
          >
            <ImageIcon className="w-4 h-4" />
          </button>

          <input
            type="text"
            placeholder={selectedImage ? "이미지에 대한 세부 질문을 남겨보세요..." : "분리배출 대상의 이름이나 질문을 남기세요..."}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            className="flex-grow bg-gray-50 border border-gray-100 px-3.5 py-2.5 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800"
          />

          <button
            onClick={() => handleSend()}
            disabled={!userInput && !selectedImage}
            className={`p-2.5 rounded-full transition-all text-white shadow-sm active:scale-95 flex items-center justify-center ${
              userInput || selectedImage
                ? 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer'
                : 'bg-gray-200 cursor-default'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
