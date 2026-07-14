import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, QrCode, MessageSquare, Trophy, AlertCircle, CheckCircle2, ChevronRight, X, Sparkles, HelpCircle } from 'lucide-react';
import { UserStats, RankingUser } from '../types';
import { ECO_RANKINGS, ECO_TIPS } from '../data/mockData';

interface HomeTabProps {
  stats: UserStats;
  onChangeTab: (tab: string) => void;
  onAddPoints: (amount: number, reason: string) => void;
  onIncrementRecycle: () => void;
}

export default function HomeTab({ stats, onChangeTab, onAddPoints, onIncrementRecycle }: HomeTabProps) {
  const [showQrModal, setShowQrModal] = useState(false);
  const [showRankModal, setShowRankModal] = useState(false);
  const [showQrSuccess, setShowQrSuccess] = useState(false);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // QR Scanning Simulator logic
  const handleSimulateScan = () => {
    setShowQrSuccess(true);
    setTimeout(() => {
      setShowQrSuccess(false);
      setShowQrModal(false);
      onAddPoints(150, '스마트 분리수거 QR 인증 성공!');
      onIncrementRecycle();
    }, 2200);
  };

  const nextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % ECO_TIPS.length);
  };

  return (
    <div className="space-y-6 pb-24">
      
      {/* 1. 상단 (Top) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 to-teal-900 rounded-3xl p-6 text-white shadow-lg shadow-emerald-950/10">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-700/30 rounded-full blur-xl"></div>
        <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-teal-600/20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 space-y-1">
          <p className="text-emerald-100/90 text-sm font-medium tracking-wide">에코지도와 함께하는 하루</p>
          <h1 className="text-2xl font-bold tracking-tight">안녕하세요.</h1>
          <p className="text-emerald-50 text-base font-light">오늘도 환경을 지켜보세요. 💚</p>
        </div>

        {/* Mini interactive fact */}
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-emerald-100/80">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>나의 분리배출 기여로 지구 온도 <b>0.02°C</b> 완화 효과</span>
          </div>
        </div>
      </div>

      {/* 2. 중앙 (Center): 오늘의 환경 실천 점수 / 포인트 / 분리배출 횟수 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 점수 Card */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-50/60 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 tracking-wider uppercase mb-1">오늘의 환경 실천 점수</p>
            <h3 className="text-3xl font-extrabold text-emerald-800 font-sans tracking-tight">{stats.todayScore}<span className="text-lg text-emerald-600 font-medium ml-1">점</span></h3>
          </div>
          <div className="mt-4">
            <div className="w-full bg-emerald-50 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${stats.todayScore}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-gray-400 mt-1.5 flex items-center justify-between">
              <span>다음 등급까지 {100 - stats.todayScore}점</span>
              <span className="font-semibold text-emerald-700">새싹 단계</span>
            </p>
          </div>
        </div>

        {/* 포인트 Card */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-50/60 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 tracking-wider uppercase mb-1">오늘 포인트</p>
            <h3 className="text-3xl font-extrabold text-amber-600 font-sans tracking-tight">
              {stats.points.toLocaleString()}<span className="text-sm text-amber-500 font-medium ml-1">EP</span>
            </h3>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">제휴 카페 및 에코숍 사용 가능</span>
            <button 
              onClick={() => onChangeTab('points')}
              className="text-xs font-semibold text-emerald-600 flex items-center gap-0.5 hover:underline"
            >
              사용처 보기 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 배출 횟수 Card */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-50/60 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-3 top-3 w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 tracking-wider uppercase mb-1">오늘 분리배출 횟수</p>
            <h3 className="text-3xl font-extrabold text-teal-800 font-sans tracking-tight">
              {stats.recyclingCount}<span className="text-lg text-teal-600 font-medium ml-1">회</span>
            </h3>
          </div>
          <div className="mt-4">
            <p className="text-[11px] text-gray-400">
              탄소 배출 절감량: <span className="font-semibold text-emerald-700 font-sans">{(stats.recyclingCount * 0.45).toFixed(2)} kg CO₂</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. 아래 (Bottom): 빠른 실행 버튼 (Quick Actions) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-800 px-1">빠른 실행 버튼</h3>
        <div className="grid grid-cols-2 gap-3.5">
          {/* 주변 쓰레기통 찾기 -> 지도 */}
          <button
            id="quick-btn-map"
            onClick={() => onChangeTab('map')}
            className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50/10 shadow-sm text-left transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 transition-colors group-hover:bg-emerald-200">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">주변 수거함 찾기</p>
              <p className="text-[11px] text-gray-400">내 주변 플라스틱 수거기</p>
            </div>
          </button>

          {/* QR 스캔 -> QR Modal */}
          <button
            id="quick-btn-qr"
            onClick={() => setShowQrModal(true)}
            className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50/10 shadow-sm text-left transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 transition-colors group-hover:bg-amber-200">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">QR 스캔</p>
              <p className="text-[11px] text-gray-400">배출 인증하고 포인트 받기</p>
            </div>
          </button>

          {/* AI에게 물어보기 -> AI 분리배출 */}
          <button
            id="quick-btn-ai"
            onClick={() => onChangeTab('ai')}
            className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50/10 shadow-sm text-left transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 transition-colors group-hover:bg-purple-200">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">AI에게 물어보기</p>
              <p className="text-[11px] text-gray-400">사진 찍어 분리배출 검색</p>
            </div>
          </button>

          {/* 환경 랭킹 -> Rank Modal */}
          <button
            id="quick-btn-ranking"
            onClick={() => setShowRankModal(true)}
            className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50/10 shadow-sm text-left transition-all group"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 transition-colors group-hover:bg-blue-200">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">환경 랭킹</p>
              <p className="text-[11px] text-gray-400">우리 대학, 친구들 순위</p>
            </div>
          </button>
        </div>
      </div>

      {/* 4. 오늘의 에코 카드 뉴스 / 환경 수칙 */}
      <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100/50 relative">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-emerald-800">
            <AlertCircle className="w-4 h-4 text-emerald-600" />
            <h4 className="text-xs font-bold tracking-tight uppercase">오늘의 에코 가이드</h4>
          </div>
          <button 
            onClick={nextTip}
            className="text-[11px] font-bold text-emerald-700 bg-white border border-emerald-100 px-2.5 py-0.5 rounded-full hover:bg-emerald-50 active:scale-95 transition-all"
          >
            다음 팁 보기
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTipIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="space-y-1"
          >
            <h5 className="text-sm font-bold text-gray-800">{ECO_TIPS[currentTipIndex].title}</h5>
            <p className="text-xs text-gray-600 leading-relaxed font-light">{ECO_TIPS[currentTipIndex].content}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* QR MODAL (SIMULATOR) */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative overflow-hidden border border-gray-100">
            <button 
              onClick={() => setShowQrModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center space-y-4">
              <div className="space-y-1">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">QR 분리배출 캠페인</span>
                <h3 className="text-lg font-bold text-gray-900 pt-1">수거함 QR 인증하기</h3>
                <p className="text-xs text-gray-500">스마트 수거함 또는 수거용기에 붙어있는<br />QR코드를 인식시켜 환경 실천을 증명하세요.</p>
              </div>

              {!showQrSuccess ? (
                <div className="space-y-4">
                  {/* Mock camera view */}
                  <div className="aspect-square bg-gray-950 rounded-2xl relative flex flex-col items-center justify-center border-4 border-emerald-500 overflow-hidden shadow-inner">
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-400"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-emerald-400"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-emerald-400"></div>
                    
                    {/* Animated scanning red line */}
                    <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 animate-bounce top-1/2 shadow-[0_0_8px_#34d399]"></div>
                    
                    <QrCode className="w-24 h-24 text-white/20 animate-pulse" />
                    
                    <span className="absolute bottom-3 text-[10px] text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-md">수거함 카메라 인식 중...</span>
                  </div>

                  <button
                    onClick={handleSimulateScan}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <QrCode className="w-4 h-4" /> 가상 QR코드 스캔 완료하기
                  </button>
                </div>
              ) : (
                <div className="py-6 space-y-3 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-scale-up">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-gray-900">배출 실천 인증 성공!</h4>
                    <p className="text-xs text-emerald-600 font-semibold font-mono">+150 EP 에코포인트 적립</p>
                    <p className="text-[10px] text-gray-400">탄소 절감 기여로 점수가 15점 올랐습니다.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RANK MODAL */}
      {showRankModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden border border-gray-100 max-h-[80vh] flex flex-col">
            <button 
              onClick={() => setShowRankModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="space-y-1 pb-4 border-b border-gray-100 flex-shrink-0">
              <div className="flex items-center gap-1.5 text-emerald-800">
                <Trophy className="w-4 h-4 text-emerald-600" />
                <h3 className="text-base font-bold text-gray-900">실시간 에코 챔피언십 🏆</h3>
              </div>
              <p className="text-xs text-gray-500">대학생 환경 동아리 및 일반 시민들의 주간 자원순환 순위입니다.</p>
            </div>

            {/* University Leaderboard Stats summary */}
            <div className="bg-emerald-50/50 p-3.5 rounded-2xl my-3 flex-shrink-0 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-emerald-800">선두 대학교</p>
                <p className="text-sm font-extrabold text-emerald-900">서울대학교 에코그린</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400">주간 총 자원순환량</p>
                <p className="text-xs font-bold text-emerald-700">142,500회</p>
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto space-y-2 flex-grow pr-1">
              {ECO_RANKINGS.map((user) => (
                <div 
                  key={user.rank} 
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                    user.isMe 
                      ? 'bg-emerald-50 border-emerald-200 shadow-sm' 
                      : 'bg-white border-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold font-mono ${
                      user.rank === 1 ? 'bg-amber-100 text-amber-800' :
                      user.rank === 2 ? 'bg-slate-100 text-slate-800' :
                      user.rank === 3 ? 'bg-amber-50 text-amber-900' : 'text-gray-500'
                    }`}>
                      {user.rank}
                    </span>
                    <div>
                      <p className={`text-xs font-bold ${user.isMe ? 'text-emerald-900' : 'text-gray-800'}`}>
                        {user.name}
                      </p>
                      <p className="text-[10px] text-gray-400">{user.university}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold font-mono ${user.isMe ? 'text-emerald-700' : 'text-gray-600'}`}>
                    {user.points.toLocaleString()} EP
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 flex-shrink-0 mt-3">
              <button
                onClick={() => {
                  setShowRankModal(false);
                  onChangeTab('points');
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-2.5 rounded-xl text-xs font-bold shadow-md transition-all"
              >
                도전 과제 해결하고 순위 올리기
              </button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}
