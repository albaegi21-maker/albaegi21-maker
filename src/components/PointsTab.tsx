import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle2, ChevronRight, X, Sparkles, ShoppingBag, ArrowRight, ShieldAlert, Check } from 'lucide-react';
import { Challenge, Coupon, UserStats } from '../types';

interface PointsTabProps {
  stats: UserStats;
  challenges: Challenge[];
  coupons: Coupon[];
  onCompleteChallenge: (id: string, pointsAwarded: number) => void;
  onDeductPoints: (amount: number, couponTitle?: string) => boolean;
}

export default function PointsTab({ stats, challenges, coupons, onCompleteChallenge, onDeductPoints }: PointsTabProps) {
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [showBarcode, setShowBarcode] = useState(false);
  const [purchaseError, setPurchaseError] = useState(false);

  const handleCouponClick = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setPurchaseError(false);
    setShowBarcode(false);
  };

  const handlePurchase = () => {
    if (!selectedCoupon) return;
    
    const success = onDeductPoints(selectedCoupon.pointsCost, selectedCoupon.title);
    if (success) {
      setShowBarcode(true);
    } else {
      setPurchaseError(true);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      
      {/* Points Summary Header Card */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-6 text-white shadow-md flex items-center justify-between relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-amber-400/20 rounded-full blur-xl"></div>
        <div className="space-y-1 z-10">
          <p className="text-amber-100 text-xs font-semibold tracking-wider uppercase">보유 에코 마일리지</p>
          <h2 className="text-4xl font-extrabold font-sans tracking-tight">
            {stats.points.toLocaleString()}
            <span className="text-lg text-amber-100 font-medium ml-1">EP</span>
          </h2>
          <p className="text-[11px] text-amber-50/80 font-light pt-1">오늘 획득한 포인트: <b>+{(stats.recyclingCount * 50).toLocaleString()} EP</b></p>
        </div>
        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white z-10 shadow-inner">
          <Award className="w-8 h-8 animate-pulse" />
        </div>
      </div>

      {/* Challenges & Quests Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" /> 오늘 환경 보호 미션
          </h3>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">상시 업데이트</span>
        </div>

        <div className="space-y-2.5">
          {challenges.map((chal) => (
            <div 
              key={chal.id}
              className={`flex items-start justify-between p-3.5 rounded-2xl border transition-all ${
                chal.completed 
                  ? 'bg-gray-50/50 border-gray-100 opacity-70' 
                  : 'bg-white border-emerald-50 hover:border-emerald-100 shadow-sm'
              }`}
            >
              <div className="space-y-1 max-w-[70%]">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    chal.type === 'daily' 
                      ? 'bg-teal-50 text-teal-800 border border-teal-100' 
                      : 'bg-indigo-50 text-indigo-800 border border-indigo-100'
                  }`}>
                    {chal.type === 'daily' ? '일일 미션' : '주간 미션'}
                  </span>
                  <span className="text-[10px] text-amber-600 font-extrabold font-mono">+{chal.points} EP</span>
                </div>
                <h4 className={`text-xs font-bold leading-tight ${chal.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {chal.title}
                </h4>
                <p className="text-[10px] text-gray-400 leading-snug font-light">{chal.description}</p>
              </div>

              <button
                disabled={chal.completed}
                onClick={() => onCompleteChallenge(chal.id, chal.points)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all shadow-sm ${
                  chal.completed 
                    ? 'bg-gray-100 text-gray-400 shadow-none cursor-default flex items-center gap-1' 
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                }`}
              >
                {chal.completed ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> 완료됨
                  </>
                ) : '미션 완료하기'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Eco Coupon / Gift Shop Store */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-800 px-1 flex items-center gap-1.5">
          <ShoppingBag className="w-4 h-4 text-emerald-600" /> 친환경 에코 상품권 상점
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {coupons.map((coupon) => (
            <button
              id={`coupon-btn-${coupon.id}`}
              key={coupon.id}
              onClick={() => handleCouponClick(coupon)}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-emerald-100 shadow-sm text-left transition-all active:scale-98 flex flex-col group"
            >
              {/* Image banner */}
              <div className="w-full h-24 overflow-hidden bg-gray-50 relative">
                <img referrerPolicy="no-referrer" src={coupon.image} alt={coupon.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-[1px] text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
                  {coupon.category}
                </span>
              </div>

              {/* Title & Cost info */}
              <div className="p-3 space-y-1.5 flex-grow flex flex-col justify-between">
                <h4 className="text-[11px] font-bold text-gray-800 leading-tight line-clamp-2">
                  {coupon.title}
                </h4>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-extrabold text-amber-600 font-mono">
                    {coupon.pointsCost.toLocaleString()} EP
                  </span>
                  <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                    교환하기
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* COUPON REDEEM MODAL (SIMULATOR) */}
      <AnimatePresence>
        {selectedCoupon && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative overflow-hidden border border-gray-100">
              <button 
                onClick={() => setSelectedCoupon(null)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center space-y-4 pt-2">
                <div className="space-y-1">
                  <span className="bg-amber-100 text-amber-800 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase">
                    {selectedCoupon.category} 상품권
                  </span>
                  <h3 className="text-base font-extrabold text-gray-900">{selectedCoupon.title}</h3>
                </div>

                {!showBarcode ? (
                  <>
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-inner max-h-40 bg-gray-50 flex items-center justify-center">
                      <img referrerPolicy="no-referrer" src={selectedCoupon.image} alt={selectedCoupon.title} className="w-full h-full object-cover" />
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed font-light px-2">
                      {selectedCoupon.description}
                    </p>

                    <div className="bg-gray-50 p-3 rounded-2xl flex items-center justify-between text-xs border border-gray-100">
                      <span className="text-gray-500">교환 비용</span>
                      <span className="font-extrabold text-amber-600 font-mono">{selectedCoupon.pointsCost.toLocaleString()} EP</span>
                    </div>

                    {purchaseError && (
                      <div className="bg-rose-50 border border-rose-100 rounded-xl p-2.5 flex items-start gap-1.5 text-[10px] text-rose-800 text-left animate-shake">
                        <ShieldAlert className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                        <span>에코포인트가 부족합니다! 지도의 스마트 자원순환 수거기에서 QR 인증 배출을 하거나 AI 비서 질문에 도전하여 포인트를 모아보세요.</span>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedCoupon(null)}
                        className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-xs font-bold active:scale-95 transition-all"
                      >
                        취소
                      </button>
                      <button
                        onClick={handlePurchase}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md"
                      >
                        EP로 포인트 교환
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="py-4 space-y-4 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-gray-900">상품권 발급 완료!</h4>
                      <p className="text-[10px] text-gray-400">오프라인 매장 및 파트너 거점에서 바코드를 제시하세요.</p>
                    </div>

                    {/* Simulated High-quality Barcode */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-inner flex flex-col items-center justify-center space-y-2 w-full">
                      {/* Barcode bars code */}
                      <div className="flex items-center justify-center h-16 w-56 space-x-[1px] opacity-90">
                        {Array.from({ length: 42 }).map((_, idx) => {
                          const heights = [100, 80, 100, 60, 100, 80, 40, 100, 100, 70, 90, 100, 50, 100];
                          const width = (idx % 3 === 0) ? 'w-[4px]' : (idx % 2 === 0) ? 'w-[2px]' : 'w-[1px]';
                          return (
                            <div 
                              key={idx} 
                              className={`bg-gray-900 ${width}`} 
                              style={{ height: `${heights[idx % heights.length]}%` }}
                            ></div>
                          );
                        })}
                      </div>
                      <span className="text-xs font-mono text-gray-600 tracking-[0.2em] font-bold">ECO-RED-{Math.floor(1000 + Math.random() * 9000)}-482</span>
                    </div>

                    <button
                      onClick={() => setSelectedCoupon(null)}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white py-2.5 rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md"
                    >
                      내 쿠폰함 닫기
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
