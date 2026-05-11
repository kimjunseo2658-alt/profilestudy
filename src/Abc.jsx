import React, { useState } from 'react';

const Abc = () => {
  const quotes = [
    "어제와 똑같은 삶을 살면서 다른 미래를 기대하는 것은 정신병 초기 증세다.",
    "실패는 성공을 맛내는 양념이다.",
    "나만이 내 인생을 바꿀 수 있다. 아무도 날 대신해 줄 수 없다.",
    "한 번의 실패와 영원한 실패를 혼동하지 마라.",
    "먼저 핀 꽃은 먼저 진다. 남보다 먼저 꽃이 안 피었다고 초조해하지 마라."
  ];

  const [currentQuote, setCurrentQuote] = useState("버튼을 눌러 오늘의 영감을 얻으세요.");
  const [history, setHistory] = useState([]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const newQuote = quotes[randomIndex];
    setCurrentQuote(newQuote);
    setHistory([newQuote, ...history]);
  };

  // map 대신 for 문을 사용하여 리스트 아이템 생성
  const renderHistory = () => {
    const historyList = [];
    for (let i = 0; i < history.length; i++) {
      historyList.push(
        <li 
          key={i} 
          className="mb-3 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white text-sm animate-fadeIn"
        >
          {history[i]}
        </li>
      );
    }
    return historyList;
  };

  return (
    // 배경: 생동감 있는 그라데이션
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      
      {/* 메인 컨테이너: Glassmorphism */}
      <div className="w-full max-w-lg bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-8 text-center">
        
        <h1 className="text-3xl font-bold text-white mb-8 tracking-tight">
          Quote Generator
        </h1>

        {/* 현재 명언 영역 */}
        <div className="min-h-[120px] flex items-center justify-center mb-8">
          <p className="text-xl font-medium text-white leading-relaxed italic">
            "{currentQuote}"
          </p>
        </div>

        {/* 생성 버튼 */}
        <button 
          onClick={generateQuote}
          className="w-full py-4 bg-white/30 hover:bg-white/40 border border-white/50 rounded-2xl text-white font-semibold transition-all active:scale-95 shadow-lg mb-10"
        >
          새 명언 뽑기
        </button>

        {/* 히스토리 영역 */}
        <div className="text-left">
          <h3 className="text-white/80 text-sm font-semibold mb-4 uppercase tracking-widest ml-1">
            History
          </h3>
          <ul className="max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {renderHistory()}
          </ul>
          {history.length === 0 && (
            <p className="text-white/40 text-center text-sm py-4">아직 기록이 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Abc;