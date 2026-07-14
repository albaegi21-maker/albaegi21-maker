import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, Compass, Heart, TreePine, Award, Zap, HelpCircle } from 'lucide-react';
import { UserStats } from '../types';
import { User as FirebaseUser } from 'firebase/auth';
import { ActivityLog } from '../lib/sheets';

interface MyPageTabProps {
  stats: UserStats;
  sheetsUser: FirebaseUser | null;
  sheetsToken: string | null;
  sheetsSpreadsheetId: string | null;
  sheetsSpreadsheetUrl: string | null;
  sheetsLogs: ActivityLog[];
  isConnectingSheets: boolean;
  onConnectSheets: () => void;
  onDisconnectSheets: () => void;
  onSyncPastData: () => void;
}

export default function MyPageTab({ 
  stats,
  sheetsUser,
  sheetsToken,
  sheetsSpreadsheetId,
  sheetsSpreadsheetUrl,
  sheetsLogs,
  isConnectingSheets,
  onConnectSheets,
  onDisconnectSheets,
  onSyncPastData
}: MyPageTabProps) {
  // Badge collection list helper
  const BADGES = [
    {
      id: 'bd-1',
      title: '에코 비기너',
      desc: '에코지도에 가입하고 첫 자원순환 탐색 완료',
      icon: Compass,
      color: 'bg-teal-50 text-teal-600 border-teal-100',
      unlocked: true
    },
    {
      id: 'bd-2',
      title: '스마트 배출러',
      desc: '스마트 AI 수거함을 통한 1회 이상 완벽 분리배출 인증',
      icon: Zap,
      color: 'bg-purple-50 text-purple-600 border-purple-100',
      unlocked: stats.recyclingCount >= 1
    },
    {
      id: 'bd-3',
      title: 'AI 분리배출 탐색가',
      desc: '에코지니 AI 챗봇에게 올바른 분리배출 자문 받기',
      icon: Shield,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
      unlocked: true
    },
    {
      id: 'bd-4',
      title: '지구의 구원자',
      desc: '누적 탄소 절감 5kg CO₂ 달성',
      icon: TreePine,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      unlocked: stats.carbonSaved >= 5.0
    },
    {
      id: 'bd-5',
      title: '에코 기부 천사',
      desc: '포인트 샵에서 에코 쿠폰을 1회 이상 교환하기',
      icon: Heart,
      color: 'bg-rose-50 text-rose-600 border-rose-100',
      unlocked: stats.points < 2500 // Unlocks when they redeem points
    }
  ];

  const unlockedCount = BADGES.filter(b => b.unlocked).length;

  return (
    <div className="space-y-6 pb-24">
      
      {/* Profile summary card */}
      <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 flex-shrink-0">
          <User className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-extrabold text-gray-900">나자연 <span className="text-xs text-gray-400 font-light font-sans">albaegi21@albaegi.co.kr</span></h3>
            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
              {stats.level}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 font-light">
            서울대학교 환경에코 서포터즈 3기 활동 중 💚
          </p>
          <div className="flex items-center gap-3 pt-0.5">
            <span className="text-[10px] text-gray-400">활동 연속성: <b className="text-emerald-700 font-sans">{stats.streak}일째</b></span>
            <span className="text-[10px] text-gray-400">뱃지: <b className="text-teal-700 font-sans">{unlockedCount} / {BADGES.length}개</b></span>
          </div>
        </div>
      </div>

      {/* Sustainability Impact Metrics Panel */}
      <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-3xl p-6 text-white shadow-md space-y-4">
        <h4 className="text-xs font-bold tracking-wider uppercase text-emerald-300">누적 자원순환 영향력 평가</h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-0.5">
            <p className="text-[10px] text-emerald-200/80 font-medium">감축한 탄소 배출량</p>
            <h5 className="text-2xl font-extrabold font-sans">
              {stats.carbonSaved.toFixed(2)}
              <span className="text-xs font-normal text-emerald-300 ml-0.5">kg CO₂</span>
            </h5>
          </div>

          <div className="space-y-0.5">
            <p className="text-[10px] text-emerald-200/80 font-medium">절약한 플라스틱 생수병</p>
            <h5 className="text-2xl font-extrabold font-sans">
              {Math.ceil(stats.recyclingCount * 4.3)}
              <span className="text-xs font-normal text-emerald-300 ml-0.5">개</span>
            </h5>
          </div>

          <div className="space-y-0.5 col-span-2 pt-2 border-t border-emerald-800/60 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-emerald-200/80">어린 소나무 식재 효과</p>
              <p className="text-xs font-bold text-emerald-100">매년 소나무 <span className="text-emerald-300 font-extrabold">{(stats.carbonSaved * 0.15).toFixed(2)}그루</span>를 심은 자연 정화 효과</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-emerald-300">
              <TreePine className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Google Sheets Sync Integration Card */}
      <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
            <span className="w-5 h-5 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700">📊</span>
            구글 스프레드시트 실시간 연동
          </h4>
          <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
            sheetsSpreadsheetId ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-400'
          }`}>
            {sheetsSpreadsheetId ? '연동 완료' : '미연동'}
          </span>
        </div>

        {!sheetsUser ? (
          <div className="space-y-3 py-1">
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              구글 스프레드시트와 연동하여 분리배출, 포인트 획득, 챌린지 등의 친환경 활동을 나만의 그린 로그 시트에 실시간으로 기록하세요!
            </p>
            
            {/* Standard compliant Google sign in button */}
            <button 
              onClick={onConnectSheets}
              disabled={isConnectingSheets}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2.5 px-4 border border-gray-200 rounded-xl shadow-sm transition-all text-xs active:scale-98 disabled:opacity-50 cursor-pointer"
            >
              {isConnectingSheets ? (
                <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 flex-shrink-0">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              )}
              <span>구글 계정으로 로그인</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-gray-50/70 rounded-2xl p-3 border border-gray-100 flex items-center justify-between">
              <div className="space-y-0.5 min-w-0">
                <p className="text-[10px] text-gray-400">구글 연결 계정</p>
                <p className="text-xs font-bold text-gray-800 truncate">{sheetsUser.email}</p>
              </div>
              <button 
                onClick={onDisconnectSheets}
                className="text-[10px] text-rose-600 hover:text-rose-700 font-bold bg-rose-50 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                연동 해제
              </button>
            </div>

            {sheetsSpreadsheetId ? (
              <div className="space-y-3">
                <div className="space-y-1">
                  <p className="text-[10px] text-gray-400">연결된 구글 스프레드시트</p>
                  <p className="text-xs font-extrabold text-emerald-800 flex items-center gap-1.5">
                    📄 에코지도 친환경 활동 로그 (Eco Map Green Log)
                  </p>
                </div>

                <div className="flex gap-2">
                  <a 
                    href={sheetsSpreadsheetUrl || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold text-center active:scale-98 transition-all shadow-sm"
                  >
                    스프레드시트 열기 ↗
                  </a>
                  {sheetsLogs.length === 0 && (
                    <button 
                      onClick={onSyncPastData}
                      disabled={isConnectingSheets}
                      className="flex-1 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-bold active:scale-98 transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {isConnectingSheets && <span className="w-3 h-3 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></span>}
                      과거 내역 동기화
                    </button>
                  )}
                </div>

                {/* Spreadsheet recent logs table */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold">
                    <span>최근 시트 기록 ({sheetsLogs.length}개)</span>
                    <span className="text-[9px] text-emerald-600 font-mono">자동 저장 활성 ●</span>
                  </div>

                  <div className="max-h-56 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50/10 scrollbar-none">
                    {sheetsLogs.length === 0 ? (
                      <div className="py-8 text-center text-[11px] text-gray-400 font-light">
                        시트에 아직 기록이 없습니다.<br />활동을 시작하거나 '과거 내역 동기화'를 눌러보세요!
                      </div>
                    ) : (
                      <div className="divide-y divide-gray-100 text-[10px]">
                        {sheetsLogs.slice(0, 5).map((log, index) => (
                          <div key={index} className="p-2.5 flex items-center justify-between gap-3 bg-white">
                            <div className="space-y-0.5 min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className={`px-1.5 py-0.5 rounded-[4px] text-[8px] font-extrabold ${
                                  log.activity === '분리배출' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                                  log.activity === '챌린지 완료' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                  log.activity === '쿠폰 교환' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-gray-100 text-gray-600 border border-gray-200'
                                }`}>
                                  {log.activity}
                                </span>
                                <span className="text-[9px] font-bold text-gray-800 truncate">{log.details}</span>
                              </div>
                              <span className="text-[8px] text-gray-400 block font-mono font-light">{log.date}</span>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <span className={`font-bold font-mono text-[10px] ${log.points > 0 ? 'text-emerald-600' : log.points < 0 ? 'text-rose-500' : 'text-gray-500'}`}>
                                {log.points > 0 ? `+${log.points}` : log.points === 0 ? '0' : log.points} EP
                              </span>
                              {log.carbon > 0 && (
                                <span className="text-[8px] text-emerald-700 block font-light">-{log.carbon.toFixed(2)}kg CO₂</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              <div className="space-y-3 py-1 text-center">
                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  구글 계정이 확인되었습니다. 그린 로그를 실시간으로 스트리밍하여 기록할 구글 스프레드시트를 탐색하거나 생성합니다.
                </p>
                <button
                  onClick={onConnectSheets}
                  disabled={isConnectingSheets}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold active:scale-98 transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isConnectingSheets ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : '시트 생성 및 자동 연동하기'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Unlocked Badges Section */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-gray-800 px-1 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-600" /> 친환경 에코 뱃지 보관함
        </h4>

        <div className="space-y-2.5">
          {BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div 
                key={badge.id}
                className={`flex items-center gap-3.5 p-3.5 rounded-2xl border transition-all ${
                  badge.unlocked 
                    ? 'bg-white border-emerald-50 shadow-sm' 
                    : 'bg-gray-50/40 border-gray-100 opacity-50'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${
                  badge.unlocked 
                    ? badge.color 
                    : 'bg-gray-100 text-gray-400 border-gray-200'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h5 className={`text-xs font-bold ${badge.unlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                      {badge.title}
                    </h5>
                    {!badge.unlocked && (
                      <span className="text-[8px] bg-gray-100 text-gray-400 px-1.5 py-0.2 rounded-full font-bold">잠금</span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-400 leading-snug font-light line-clamp-2">
                    {badge.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
