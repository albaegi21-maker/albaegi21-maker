import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, MapPin, Navigation, Info, CheckCircle2, Plus, X, Tag, Sparkles, Locate, ShieldCheck } from 'lucide-react';
import { RecyclingLocation, LocationType } from '../types';
import { INITIAL_LOCATIONS } from '../data/mockData';

interface MapTabProps {
  locations: RecyclingLocation[];
  onAddLocation: (newLoc: RecyclingLocation) => void;
  onAddPoints: (amount: number, reason: string) => void;
  onIncrementRecycle: () => void;
}

export default function MapTab({ locations, onAddLocation, onAddPoints, onIncrementRecycle }: MapTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<LocationType | 'all'>('all');
  const [selectedLoc, setSelectedLoc] = useState<RecyclingLocation | null>(INITIAL_LOCATIONS[0]);
  
  // New Location Reporting Form State
  const [showReportForm, setShowReportForm] = useState(false);
  const [newLocName, setNewLocName] = useState('');
  const [newLocType, setNewLocType] = useState<LocationType>('plastic');
  const [newLocAddress, setNewLocAddress] = useState('');
  const [newLocDesc, setNewLocDesc] = useState('');

  // Simulated GPS position (Seoul SNU area)
  const myGps = { latitude: 37.462, longitude: 126.945 };

  // Filter & Search Locations
  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            loc.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || loc.type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [locations, searchQuery, selectedType]);

  // Handle map bin click
  const handlePinClick = (loc: RecyclingLocation) => {
    setSelectedLoc(loc);
  };

  // Handle user checking in
  const handleCheckIn = (loc: RecyclingLocation) => {
    if (loc.hasCheckedIn) return;
    
    // Simulate check-in
    onAddPoints(loc.pointsAwarded, `${loc.name} 배출 인증성공`);
    onIncrementRecycle();
    
    // Update local location state via callback or ref
    loc.hasCheckedIn = true;
    setSelectedLoc({ ...loc, hasCheckedIn: true });
  };

  // Submit Reported Location
  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName || !newLocAddress) return;

    const newLoc: RecyclingLocation = {
      id: `loc-custom-${Date.now()}`,
      name: newLocName,
      latitude: 37.45 + (Math.random() * 0.1), // Place randomly in general area
      longitude: 126.93 + (Math.random() * 0.1),
      type: newLocType,
      address: newLocAddress,
      pointsAwarded: 40,
      description: newLocDesc || '시민이 제보한 소중한 친환경 분리배출 장소입니다. 확인 후 추가 검증이 이루어집니다.'
    };

    onAddLocation(newLoc);
    onAddPoints(50, '새로운 분리배출 장소 제보 보너스');
    
    // Reset & Close
    setNewLocName('');
    setNewLocAddress('');
    setNewLocDesc('');
    setShowReportForm(false);
    setSelectedLoc(newLoc);
  };

  // Render Category Badges helper
  const renderBadge = (type: LocationType) => {
    switch(type) {
      case 'smart': return <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full">스마트 AI</span>;
      case 'plastic': return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">플라스틱 전용</span>;
      case 'bin': return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">에코 쓰레기통</span>;
      case 'center': return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">에코 주민센터</span>;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] relative">
      
      {/* Search & Filters */}
      <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm space-y-3 z-20">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="대학교명, 자원수거함 또는 지하철역 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filters Carousel */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedType('all')}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedType === 'all' 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            전체
          </button>
          <button
            onClick={() => setSelectedType('smart')}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedType === 'smart' 
                ? 'bg-purple-600 text-white shadow-sm' 
                : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
            }`}
          >
            🤖 스마트 AI
          </button>
          <button
            onClick={() => setSelectedType('plastic')}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedType === 'plastic' 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            ♻️ 플라스틱대
          </button>
          <button
            onClick={() => setSelectedType('bin')}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedType === 'bin' 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            🚮 에코 쓰레기통
          </button>
          <button
            onClick={() => setSelectedType('center')}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              selectedType === 'center' 
                ? 'bg-amber-600 text-white shadow-sm' 
                : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
            }`}
          >
            🏢 주민센터 에코
          </button>
        </div>
      </div>

      {/* Stylized Visual Map */}
      <div className="flex-grow my-3 bg-gradient-to-b from-emerald-50/40 to-teal-100/30 rounded-3xl relative overflow-hidden border border-gray-100 shadow-inner flex items-center justify-center min-h-[250px]">
        
        {/* Map Grid Grid lines to look realistic */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:32px_32px] opacity-60"></div>
        
        {/* Map landmarks / parks to look premium */}
        <div className="absolute top-1/4 left-1/3 w-36 h-20 bg-emerald-100/40 rounded-full blur-xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-24 bg-teal-100/50 rounded-full blur-xl"></div>
        <div className="absolute bottom-8 left-8 w-24 h-24 bg-teal-100/30 rounded-full blur-lg"></div>

        {/* Hand-drawn University boundaries */}
        <div className="absolute top-10 left-10 p-2 border border-dashed border-emerald-300 rounded-2xl bg-white/40 text-[10px] text-emerald-800 font-bold backdrop-blur-[1px]">
          🎓 서울대학교 관악캠퍼스
        </div>
        <div className="absolute top-48 right-12 p-2 border border-dashed border-emerald-300 rounded-2xl bg-white/40 text-[10px] text-emerald-800 font-bold backdrop-blur-[1px]">
          🎓 신촌 대학가 구역
        </div>

        {/* Current GPS marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <div className="relative">
            <span className="absolute inline-flex h-8 w-8 rounded-full bg-blue-400 opacity-40 animate-ping -left-1.5 -top-1.5"></span>
            <div className="w-5 h-5 bg-blue-600 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white">
              <Locate className="w-3 h-3" />
            </div>
          </div>
          <span className="text-[9px] font-bold bg-blue-900 text-white px-1.5 py-0.5 rounded shadow mt-1">현재 내 위치</span>
        </div>

        {/* Interactive Pins */}
        {filteredLocations.map((loc, idx) => {
          const isSelected = selectedLoc?.id === loc.id;
          
          // Generate somewhat stable visually-spread map coordinates based on index or hardcoded values
          const visualX = 15 + ((idx * 27) % 70); 
          const visualY = 15 + ((idx * 19 + 7) % 70); 

          return (
            <button
              id={`map-pin-${loc.id}`}
              key={loc.id}
              onClick={() => handlePinClick(loc)}
              className="absolute transition-all duration-300 transform hover:scale-110 active:scale-95"
              style={{ left: `${visualX}%`, top: `${visualY}%` }}
            >
              <div className="relative flex flex-col items-center">
                {/* Pin Head */}
                <div className={`p-1.5 rounded-full border-2 shadow-lg transition-colors ${
                  isSelected 
                    ? 'bg-rose-500 border-white text-white scale-125 z-30' 
                    : loc.type === 'smart' 
                      ? 'bg-purple-600 border-white text-white' 
                      : loc.type === 'center'
                        ? 'bg-amber-500 border-white text-white'
                        : 'bg-emerald-600 border-white text-white'
                }`}>
                  <MapPin className="w-4 h-4" />
                </div>
                
                {/* Visual Label (only show for selected or first few to avoid clutter) */}
                {(isSelected || idx < 3) && (
                  <div className="absolute top-8 bg-gray-900/90 text-white text-[8px] font-semibold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap max-w-[100px] truncate backdrop-blur-[1px] z-20">
                    {loc.name.split(' ')[0]}
                  </div>
                )}
              </div>
            </button>
          );
        })}

        {/* Quick Report Location Floating Action Button */}
        <button
          onClick={() => setShowReportForm(true)}
          className="absolute bottom-4 right-4 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-full shadow-lg active:scale-95 transition-all text-xs font-bold flex items-center gap-1.5 z-10"
        >
          <Plus className="w-4 h-4" /> 제보하기
        </button>
      </div>

      {/* Location Details Sheet Card */}
      <AnimatePresence mode="wait">
        {selectedLoc && (
          <motion.div
            key={selectedLoc.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xl space-y-3 z-20 flex-shrink-0"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  {renderBadge(selectedLoc.type)}
                  <span className="text-[10px] font-bold text-emerald-600 font-mono">
                    +{selectedLoc.pointsAwarded} EP 적립
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 leading-tight">
                  {selectedLoc.name}
                </h4>
              </div>
              <button 
                onClick={() => setSelectedLoc(null)}
                className="text-gray-400 hover:text-gray-600 p-1 bg-gray-50 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-gray-500 font-light leading-snug">
              {selectedLoc.address}
            </p>

            <div className="bg-emerald-50/50 p-2.5 rounded-xl flex items-start gap-2 text-[11px] text-emerald-950 font-light">
              <Info className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{selectedLoc.description}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleCheckIn(selectedLoc)}
                disabled={selectedLoc.hasCheckedIn}
                className={`flex-grow py-3 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 ${
                  selectedLoc.hasCheckedIn
                    ? 'bg-gray-100 text-gray-400 shadow-none cursor-default'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                }`}
              >
                {selectedLoc.hasCheckedIn ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> 분리배출인증 완료됨
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> 현장 체크인 & 배출 인증
                  </>
                )}
              </button>
              
              <a
                href={`https://map.kakao.com/?q=${encodeURIComponent(selectedLoc.address)}`}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl border border-gray-100 active:scale-95 transition-all flex items-center justify-center"
                title="길찾기"
              >
                <Navigation className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report New Location Form (Modal) */}
      {showReportForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative overflow-hidden border border-gray-100">
            <button 
              onClick={() => setShowReportForm(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
            
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">시민 제보 캠페인</span>
                <h3 className="text-lg font-bold text-gray-900 pt-1">수거 장소 제보하기 ♻️</h3>
                <p className="text-xs text-gray-500">지도로 공유되지 않은 나만의 숨겨진 종이팩/플라스틱 수거함, 스마트 기기를 공유해주세요!</p>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700">수거 장소 이름</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 서울대학교 85동 자원회수 로봇"
                    value={newLocName}
                    onChange={(e) => setNewLocName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">수거함 유형</label>
                  <select
                    value={newLocType}
                    onChange={(e) => setNewLocType(e.target.value as LocationType)}
                    className="w-full bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800"
                  >
                    <option value="smart">🤖 스마트 AI 수거함</option>
                    <option value="plastic">♻️ 플라스틱 전용 배출대</option>
                    <option value="bin">🚮 에코 가로 쓰레기통</option>
                    <option value="center">🏢 주민센터 에코 거점</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">상세 주소</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 서울특별시 관악구 대학동 ... 제보 1층 우측"
                    value={newLocAddress}
                    onChange={(e) => setNewLocAddress(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">간단한 설명 및 이용 팁</label>
                  <textarea
                    placeholder="예: 투명 페트병만 넣을 수 있습니다. 오후 6시까지 이용 가능해요."
                    value={newLocDesc}
                    onChange={(e) => setNewLocDesc(e.target.value)}
                    rows={2}
                    className="w-full bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all text-gray-800 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" /> 제보 제출하고 50 EP 받기
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
