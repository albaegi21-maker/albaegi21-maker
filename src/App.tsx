import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Info, HelpCircle, Bell, Award, Sparkles } from 'lucide-react';
import { RecyclingLocation, Challenge, Coupon, UserStats, ChatMessage } from './types';
import { INITIAL_LOCATIONS, INITIAL_CHALLENGES, ECO_COUPONS } from './data/mockData';

// Google Workspace / Firebase integration
import { User as FirebaseUser } from 'firebase/auth';
import { ActivityLog, searchSpreadsheet, createSpreadsheet, appendLogToSheet, readLogsFromSheet } from './lib/sheets';
import { initAuth, googleSignIn, logout as firebaseLogout, setAccessToken } from './lib/firebase';

// Component imports
import BottomNav from './components/BottomNav';
import HomeTab from './components/HomeTab';
import MapTab from './components/MapTab';
import AiRecycleTab from './components/AiRecycleTab';
import PointsTab from './components/PointsTab';
import MyPageTab from './components/MyPageTab';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  
  // Google Sheets integration state
  const [sheetsUser, setSheetsUser] = useState<FirebaseUser | null>(null);
  const [sheetsToken, setSheetsToken] = useState<string | null>(null);
  const [sheetsSpreadsheetId, setSheetsSpreadsheetId] = useState<string | null>(localStorage.getItem('sheets_spreadsheet_id'));
  const [sheetsSpreadsheetUrl, setSheetsSpreadsheetUrl] = useState<string | null>(localStorage.getItem('sheets_spreadsheet_url'));
  const [sheetsLogs, setSheetsLogs] = useState<ActivityLog[]>([]);
  const [isConnectingSheets, setIsConnectingSheets] = useState(false);

  // App-wide user states
  const [stats, setStats] = useState<UserStats>({
    points: 1450,
    recyclingCount: 14,
    carbonSaved: 6.30,
    badgeCount: 3,
    level: '에코 새싹 2단계',
    streak: 5,
    todayScore: 65
  });

  const [locations, setLocations] = useState<RecyclingLocation[]>(INITIAL_LOCATIONS);
  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  
  // App-wide notification states
  const [notification, setNotification] = useState<{ text: string; points?: number } | null>(null);

  // Chat history with Eco Genie
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'welcome-init',
      role: 'model',
      text: '안녕하세요! 친환경 지킴이 AI 비서 **에코지니(Eco Genie)** 입니다. 💚\n\n대학생 여러분의 에코 캠페인을 지지합니다! 분리배출하고 싶은 쓰레기 사진을 촬영해 전송하거나, 궁금한 질문("김치찌개 용기는 어떻게 씻어버려야 하나요?")을 편하게 남겨주세요.',
      timestamp: '오전 09:00'
    }
  ]);

  // Handle Firebase Auth and token caching on mount
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setSheetsUser(user);
        setSheetsToken(token);
        setAccessToken(token);
        if (sheetsSpreadsheetId) {
          readLogsFromSheet(token, sheetsSpreadsheetId).then(setSheetsLogs);
        }
      },
      () => {
        setSheetsUser(null);
        setSheetsToken(null);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, [sheetsSpreadsheetId]);

  // Sheets connection flows
  const handleConnectSheets = async () => {
    setIsConnectingSheets(true);
    try {
      const res = await googleSignIn();
      if (res) {
        setSheetsUser(res.user);
        setSheetsToken(res.accessToken);
        setAccessToken(res.accessToken);

        // 1. Search Google Drive for spreadsheet
        let id = await searchSpreadsheet(res.accessToken);
        let url = '';

        if (id) {
          url = `https://docs.google.com/spreadsheets/d/${id}`;
        } else {
          // 2. Create if not exists
          const newSheet = await createSpreadsheet(res.accessToken);
          if (newSheet) {
            id = newSheet.id;
            url = newSheet.url;
          }
        }

        if (id && url) {
          setSheetsSpreadsheetId(id);
          setSheetsSpreadsheetUrl(url);
          localStorage.setItem('sheets_spreadsheet_id', id);
          localStorage.setItem('sheets_spreadsheet_url', url);

          // Get spreadsheet activity log history
          const logs = await readLogsFromSheet(res.accessToken, id);
          setSheetsLogs(logs);

          // Give a welcome bonus
          handleAddPoints(100, '구글 스프레드시트 에코 로그 최초 연결 보너스! 📊');
        }
      }
    } catch (err) {
      console.error('Failed to connect Google Sheets:', err);
    } finally {
      setIsConnectingSheets(false);
    }
  };

  const handleDisconnectSheets = async () => {
    await firebaseLogout();
    setSheetsUser(null);
    setSheetsToken(null);
    setAccessToken(null);
    setSheetsSpreadsheetId(null);
    setSheetsSpreadsheetUrl(null);
    setSheetsLogs([]);
    localStorage.removeItem('sheets_spreadsheet_id');
    localStorage.removeItem('sheets_spreadsheet_url');
  };

  const handleSyncPastData = async () => {
    if (!sheetsToken || !sheetsSpreadsheetId) return;
    setIsConnectingSheets(true);
    try {
      // Append initial setup milestone logs to showcase real-time populating
      const mockMilestones = [
        { activity: '계정 연동', details: '에코지도 서비스와 구글 스프레드시트 연동 성공', points: 100, carbon: 0.0 },
        { activity: '분리배출', details: '서울대학교 85동 자원회수로봇 배출인증', points: 150, carbon: 0.45 },
        { activity: '챌린지 완료', details: '텀블러 사용 에코인증 미션 해결', points: 200, carbon: 0.0 }
      ];

      for (const item of mockMilestones) {
        await appendLogToSheet(sheetsToken, sheetsSpreadsheetId, item);
      }

      const logs = await readLogsFromSheet(sheetsToken, sheetsSpreadsheetId);
      setSheetsLogs(logs);
      handleAddPoints(50, '이전 에코 마일리지 내역 동기화 성공! 🔄');
    } catch (err) {
      console.error('Failed to sync historical logs:', err);
    } finally {
      setIsConnectingSheets(false);
    }
  };

  const logActivityToSheet = async (activity: string, details: string, points: number, carbon: number) => {
    if (sheetsToken && sheetsSpreadsheetId) {
      const success = await appendLogToSheet(sheetsToken, sheetsSpreadsheetId, { activity, details, points, carbon });
      if (success) {
        const updatedLogs = await readLogsFromSheet(sheetsToken, sheetsSpreadsheetId);
        setSheetsLogs(updatedLogs);
      }
    }
  };

  // Utility to handle general point increments
  const handleAddPoints = (amount: number, reason: string) => {
    setStats((prev) => {
      const newPoints = prev.points + amount;
      const newScore = Math.min(100, prev.todayScore + Math.floor(Math.max(0, amount) / 10));
      const updatedLevel = newPoints >= 3000 ? '에코 가디언 5단계' : 
                           newPoints >= 2000 ? '에코 히어로 4단계' : 
                           newPoints >= 1500 ? '에코 나무 3단계' : '에코 새싹 2단계';
      return {
        ...prev,
        points: newPoints,
        todayScore: newScore,
        level: updatedLevel
      };
    });

    // Display high-fidelity pop notification
    setNotification({ text: reason, points: amount !== 0 ? amount : undefined });
    setTimeout(() => {
      setNotification(null);
    }, 3000);

    // Auto-sync log entry to Google Sheets if connected!
    if (sheetsToken && sheetsSpreadsheetId) {
      let carbon = 0.0;
      let category = '포인트 적립';
      if (reason.includes('QR') || reason.includes('인증') || reason.includes('수거함') || reason.includes('배출')) {
        carbon = 0.45;
        category = '분리배출';
      } else if (reason.includes('제보') || reason.includes('등록')) {
        category = '장소 제보';
      } else if (reason.includes('도전') || reason.includes('미션') || reason.includes('챌린지')) {
        category = '챌린지 완료';
      } else if (reason.includes('쿠폰') || reason.includes('교환')) {
        category = '쿠폰 교환';
      }
      
      logActivityToSheet(category, reason, amount, carbon);
    }
  };

  // Utility to increment general recycle counts
  const handleIncrementRecycle = () => {
    setStats((prev) => ({
      ...prev,
      recyclingCount: prev.recyclingCount + 1,
      carbonSaved: prev.carbonSaved + 0.45 // +0.45kg per bottle/recycling
    }));
  };

  // Completing challenge reward
  const handleCompleteChallenge = (id: string, pointsAwarded: number) => {
    const chal = challenges.find((c) => c.id === id);
    const title = chal ? chal.title : '친환경 챌린지';
    setChallenges((prev) => 
      prev.map((c) => (c.id === id ? { ...c, completed: true } : c))
    );
    handleAddPoints(pointsAwarded, `에코 미션 완료: ${title} 🏆`);
  };

  // Deducting points when user purchases a coupon
  const handleDeductPoints = (amount: number, couponTitle?: string): boolean => {
    if (stats.points < amount) return false;
    
    setStats((prev) => ({
      ...prev,
      points: prev.points - amount
    }));

    const details = couponTitle ? `에코숍 쿠폰 교환: ${couponTitle} 🎟️` : '쿠폰 상품권 교환 성공 🎟️';
    handleAddPoints(-amount, details);
    return true;
  };


  // Adding new reported locations
  const handleAddLocation = (newLoc: RecyclingLocation) => {
    setLocations((prev) => [newLoc, ...prev]);
  };

  // Append user & model messages
  const handleAddChatMessage = (newMsg: ChatMessage) => {
    setChatHistory((prev) => [...prev, newMsg]);
  };

  // Change tab transition
  const renderActiveTabContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeTab
            stats={stats}
            onChangeTab={setCurrentTab}
            onAddPoints={handleAddPoints}
            onIncrementRecycle={handleIncrementRecycle}
          />
        );
      case 'map':
        return (
          <MapTab
            locations={locations}
            onAddLocation={handleAddLocation}
            onAddPoints={handleAddPoints}
            onIncrementRecycle={handleIncrementRecycle}
          />
        );
      case 'ai':
        return (
          <AiRecycleTab
            chatHistory={chatHistory}
            onAddMessage={handleAddChatMessage}
            onAddPoints={handleAddPoints}
          />
        );
      case 'points':
        return (
          <PointsTab
            stats={stats}
            challenges={challenges}
            coupons={ECO_COUPONS}
            onCompleteChallenge={handleCompleteChallenge}
            onDeductPoints={handleDeductPoints}
          />
        );
      case 'mypage':
        return (
          <MyPageTab 
            stats={stats}
            sheetsUser={sheetsUser}
            sheetsToken={sheetsToken}
            sheetsSpreadsheetId={sheetsSpreadsheetId}
            sheetsSpreadsheetUrl={sheetsSpreadsheetUrl}
            sheetsLogs={sheetsLogs}
            isConnectingSheets={isConnectingSheets}
            onConnectSheets={handleConnectSheets}
            onDisconnectSheets={handleDisconnectSheets}
            onSyncPastData={handleSyncPastData}
          />
        );
      default:
        return <HomeTab stats={stats} onChangeTab={setCurrentTab} onAddPoints={handleAddPoints} onIncrementRecycle={handleIncrementRecycle} />;
    }
  };

  const getHeaderTitle = () => {
    switch (currentTab) {
      case 'home': return '에코지도 (Eco Map)';
      case 'map': return '에코 수거함 지도';
      case 'ai': return '에코지니 AI 비서';
      case 'points': return '에코 챌린지 & 샵';
      case 'mypage': return '친환경 활동 프로필';
      default: return '에코지도';
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-100 flex items-center justify-center font-sans selection:bg-emerald-100 text-gray-800">
      
      {/* 
        High-fidelity device mockup container:
        We constrain it on desktop to max-w-md to resemble a beautiful,
        premium Material 3 mobile application perfectly while staying responsive on mobile.
      */}
      <div className="w-full max-w-md min-h-screen md:min-h-[850px] md:h-[850px] md:rounded-[40px] md:shadow-2xl md:border-[12px] md:border-slate-900 bg-white flex flex-col relative overflow-hidden transition-all duration-300">
        
        {/* Android status bar mock on desktop */}
        <div className="hidden md:flex h-7 bg-slate-900 text-white/95 px-6 items-center justify-between text-[10px] font-bold font-mono tracking-wider">
          <span>12:00</span>
          <div className="flex items-center gap-2">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Global Floating Toast Alert Notification */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-18 left-4 right-4 bg-emerald-900/95 text-white py-3 px-4 rounded-2xl shadow-xl z-50 flex items-center justify-between border border-emerald-800/80 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold animate-bounce">
                  +
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight">{notification.text}</p>
                  <p className="text-[10px] text-emerald-300 font-light font-sans">에코지도 캠페인에 기여해 주셔서 감사해요!</p>
                </div>
              </div>
              {notification.points && (
                <span className="text-xs font-black text-amber-300 font-mono">+{notification.points} EP</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Application Header Bar */}
        <header className="px-6 h-16 border-b border-gray-50 flex items-center justify-between bg-white flex-shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Leaf className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
                {getHeaderTitle()}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            {/* Today points counter preview on top right */}
            <div className="bg-amber-50/80 text-amber-700 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-amber-100">
              <Award className="w-3.5 h-3.5" />
              <span>{stats.points.toLocaleString()} EP</span>
            </div>
            <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400 hover:text-emerald-600 transition-colors">
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main Tab Screen Body */}
        <main className="flex-grow overflow-y-auto px-5 pt-4 pb-20 select-none">
          {renderActiveTabContent()}
        </main>

        {/* Unified Bottom Bar Navigation */}
        <BottomNav currentTab={currentTab} onChangeTab={setCurrentTab} />

      </div>
    </div>
  );
}
