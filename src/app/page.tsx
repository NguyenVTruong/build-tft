"use client";

import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  RotateCcw,
  Phone,
  MessageCircle,
  Info,
  Shield,
  Zap,
  Target,
  CheckCircle2,
  User,
  UserCircle,
  Users,
  Swords,
  ShieldCheck,
  BicepsFlexed,
  Activity,
  Sparkles,
  Flame,
  Wind,
  Trophy,
  GraduationCap,
  CalendarDays,
  Gauge,
  Menu,
  X,
  Home,
  BookOpen
} from 'lucide-react';
import Link from "next/link";

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const quizData = [
    {
      question: "Giới tính của bạn là gì?",
      options: [
        { text: "Nam giới", value: "male", icon: <User className="w-6 h-6 text-blue-500" /> },
        { text: "Nữ giới", value: "female", icon: <UserCircle className="w-6 h-6 text-pink-500" /> }
      ]
    },
    {
      question: "Bạn chơi cầu lông được bao lâu rồi?",
      options: [
        { text: "Dưới 1 năm", value: "power" },
        { text: "Từ 1 - 3 năm", value: "speed" },
        { text: "Trên 3 năm", value: "easy" }
      ]
    },
    {
      question: "Lối chơi của bạn là gì?",
      options: [
        { text: "Tấn công mạnh mẽ", value: "attack", icon: <Zap className="w-6 h-6" /> },
        { text: "Phòng thủ phản tạt", value: "defend", icon: <Shield className="w-6 h-6" /> },
        { text: "Công thủ linh hoạt", value: "balanced", icon: <Target className="w-6 h-6" /> }
      ]
    },

    {
      question: "Lực cổ tay của bạn như thế nào?",
      options: [
        { text: "Rất khỏe (Lâu năm)", value: "strong" },
        { text: "Trung bình (Phong trào)", value: "medium" },
        { text: "Yếu / Mới chơi", value: "beginner" }
      ]
    },
    {
      question: "Thương hiệu yêu thích của bạn là gì?",
      options: [
        { text: "Yonex", value: "power" },
        { text: "Lining", value: "speed" },
        { text: "Victor", value: "speed" },
        { text: "Mizuno", value: "speed" },
        { text: "Khác", value: "speed" },
      ]
    },
    {
      question: "Bạn ưu tiên điều gì khi chọn 1 cây vợt?",
      options: [
        { text: "Thông số vợt", value: "power" },
        { text: "Thương hiệu vợt", value: "speed" },
        { text: "Giá thành hợp lý", value: "easy" }
      ]
    },
    {
      question: "Mức giá mong muốn của bạn?",
      options: [
        { text: "Dưới 1 triệu", value: "power" },
        { text: "Từ 1 đến 3 triệu", value: "speed" },
        { text: "Từ 3 đến 5 triệu", value: "easy" },
        { text: "Trên 5 triệu", value: "easy" }
      ]
    }
  ];

  const handleSelection = (value) => {
    const updatedAnswers = [...userAnswers, value];
    setUserAnswers(updatedAnswers);

    if (currentStep < quizData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setUserAnswers([]);
    setShowResult(false);
  };

  const getRecommendation = () => {
    const isFemale = userAnswers.includes('female');
    const isBeginner = userAnswers.includes('beginner');
    const isAttack = userAnswers.includes('attack') || userAnswers.includes('power');
    const isDefend = userAnswers.includes('defend') || userAnswers.includes('speed');

    if (isAttack) {
      return {
        title: isFemale ? "Vợt Công Sức Mạnh (Lady Power)" : "Vợt Thiên Công (Heavy Hitter)",
        description: isFemale
            ? "Dành cho các bạn nữ có lối chơi mạnh mẽ nhưng vẫn cần sự linh hoạt để không gây quá tải cho cổ tay."
            : "Bạn là một tay vợt thiên về sức mạnh, thích những cú đập cầu cắm sân và dồn ép đối thủ.",
        specs: [
          isFemale ? "Trọng lượng: 4U (Vừa tay nữ)" : "Trọng lượng: 3U hoặc 4U",
          "Điểm cân bằng: 295mm - 300mm (Nặng đầu)",
          isBeginner ? "Độ cứng: Trung bình (Dễ tiếp cận)" : "Độ cứng: Cứng (Kiểm soát cao)",
          "Khuyên dùng: Yonex Astrox 77 Pro, Lining Tectonic 7."
        ]
      };
    } else if (isDefend) {
      return {
        title: isFemale ? "Vợt Thủ Linh Hoạt (Light Speed)" : "Vợt Thiên Thủ (Defense Wall)",
        description: "Lối chơi phòng thủ phản tạt, ưu tiên tốc độ vung vợt và khả năng điều cầu chính xác.",
        specs: [
          isFemale ? "Trọng lượng: 5U hoặc F (Siêu nhẹ)" : "Trọng lượng: 4U hoặc 5U",
          "Điểm cân bằng: 280mm - 285mm (Nhẹ đầu)",
          "Độ cứng: Dẻo (Trợ lực tốt)",
          "Khuyên dùng: Yonex Nanoflare 800, Lining Windstorm 72."
        ]
      };
    } else {
      return {
        title: "Vợt Toàn Diện (Balanced Master)",
        description: "Cân bằng giữa tấn công và phòng thủ, phù hợp cho mọi tình huống trên sân.",
        specs: [
          "Trọng lượng: 4U (Phổ thông)",
          "Điểm cân bằng: 290mm (Cân bằng)",
          "Độ cứng: Trung bình",
          "Khuyên dùng: Yonex Arcsaber 11 Play/Pro, Victor DriveX."
        ]
      };
    }
  };

  const recommendation = showResult ? getRecommendation() : null;

  return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden pt-20">
        {/* Navigation Bar */}
        <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-[100] border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Swords size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800">BADMINTON<span className="text-blue-600"></span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                  onClick={() => setActiveTab('home')}
                  className={`font-semibold transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
              >
                Trang chủ
              </button>
              <Link
                  href="/services"
                  className="font-semibold text-slate-500 hover:text-blue-500"
              >
                Sản phẩm & dịch vụ
              </Link>
              {/*<button*/}
              {/*    onClick={() => setActiveTab('home')}*/}
              {/*    className={`font-semibold transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}*/}
              {/*>*/}
              {/*  Sản phẩm & dịch vụ*/}
              {/*</button>*/}
              <button
                  onClick={() => setActiveTab('quiz')}
                  className={`font-semibold transition-colors ${activeTab === 'quiz' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
              >
                Tư vấn vợt
              </button>
              <button
                  onClick={() => setActiveTab('knowledge')}
                  className={`font-semibold transition-colors ${activeTab === 'knowledge' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}
              >
                Kiến thức
              </button>
              {/*<button*/}
              {/*    onClick={() => setActiveTab('contact')}*/}
              {/*    className={`font-semibold transition-colors ${activeTab === 'contact' ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'}`}*/}
              {/*>*/}
              {/*  Liên hệ*/}
              {/*</button>*/}
            </div>

            <div className="hidden md:block">
              <button
                  onClick={() => setActiveTab('quiz')}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
              >
                Làm Quiz
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu Drawer */}
          {isMenuOpen && (
              <div className="md:hidden bg-white border-b border-slate-200 py-6 px-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
                <button onClick={() => {setActiveTab('home'); setIsMenuOpen(false);}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-left">
                  <Home size={20} className="text-blue-600" /> Trang chủ
                </button>
                <button onClick={() => {setActiveTab('quiz'); setIsMenuOpen(false);}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-left">
                  <Zap size={20} className="text-orange-500" /> Tư vấn vợt
                </button>
                <button onClick={() => {setActiveTab('knowledge'); setIsMenuOpen(false);}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-left">
                  <BookOpen size={20} className="text-emerald-500" /> Kiến thức
                </button>
                <button onClick={() => {setActiveTab('contact'); setIsMenuOpen(false);}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-left">
                  <Phone size={20} className="text-red-500" /> Liên hệ
                </button>
              </div>
          )}
        </nav>

        {/* Main Content Areas */}
        {activeTab === 'home' && (
            <div className="animate-in fade-in duration-500">
              <header className="bg-gradient-to-br from-indigo-900 via-blue-800 to-blue-600 text-white py-24 md:py-32 px-4 relative">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight">
                    Nâng Tầm <br/><span className="text-blue-300">Kỹ Năng Thi Đấu</span>
                  </h1>
                  <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Khám phá bí mật đằng sau những cú đập cầu uy lực và cách chọn trang thiết bị phù hợp nhất cho chính bạn.
                  </p>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <button
                        onClick={() => setActiveTab('quiz')}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-white text-blue-800 px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl active:scale-95"
                    >
                      Bắt đầu Tư vấn <ChevronRight size={20} />
                    </button>
                    <button
                        onClick={() => setActiveTab('knowledge')}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/30 backdrop-blur-sm px-10 py-5 rounded-full font-bold text-xl hover:bg-white/20 transition-all"
                    >
                      Xem Kiến Thức
                    </button>
                  </div>
                </div>
              </header>

              <section className="py-24 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                <FeatureCard
                    icon={<Zap className="text-yellow-500" />}
                    title="Phân tích AI"
                    desc="Thuật toán thông minh dựa trên dữ liệu hàng ngàn vận động viên."
                />
                <FeatureCard
                    icon={<ShieldCheck className="text-green-500" />}
                    title="Chính xác 99%"
                    desc="Đưa ra gợi ý sát thực tế nhất với trình độ và lực cổ tay của bạn."
                />
                <FeatureCard
                    icon={<Trophy className="text-amber-500" />}
                    title="Sản phẩm Top đầu"
                    desc="Chỉ gợi ý các dòng vợt từ Yonex, Lining, Victor danh tiếng nhất."
                />
              </section>
            </div>
        )}

        {activeTab === 'quiz' && (
            <main id="quiz" className="max-w-4xl mx-auto py-12 px-4 animate-in slide-in-from-right-4 duration-500">
              <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100 overflow-hidden border border-slate-100">
                {!showResult ? (
                    <div className="p-8 md:p-16">
                      <div className="flex justify-between items-center mb-10">
                  <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase">
                    Bước {currentStep + 1} / {quizData.length}
                  </span>
                        <div className="flex gap-1">
                          {quizData.map((_, idx) => (
                              <div
                                  key={idx}
                                  className={`h-1.5 w-8 rounded-full transition-all ${idx <= currentStep ? 'bg-blue-600' : 'bg-slate-200'}`}
                              />
                          ))}
                        </div>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold mb-10 text-slate-800">
                        {quizData[currentStep].question}
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {quizData[currentStep].options.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSelection(opt.value)}
                                className="flex items-center justify-between p-6 rounded-2xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group animate-in slide-in-from-bottom-2 duration-300"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                              <div className="flex items-center gap-4">
                                {opt.icon && (
                                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-white group-hover:scale-110 transition-all shadow-sm">
                                      {opt.icon}
                                    </div>
                                )}
                                <span className="text-lg font-semibold text-slate-700">{opt.text}</span>
                              </div>
                              <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                            </button>
                        ))}
                      </div>
                    </div>
                ) : (
                    <div className="p-8 md:p-16">
                      <div className="text-center mb-10">
                        <div className="inline-flex p-4 rounded-full bg-green-100 text-green-600 mb-4">
                          <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Phân Tích Hoàn Tất!</h2>
                      </div>

                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8 md:p-10 mb-10">
                        <h3 className="text-2xl font-bold text-blue-900 mb-4">{recommendation.title}</h3>
                        <p className="text-slate-700 mb-8 italic border-l-4 border-blue-400 pl-4">{recommendation.description}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {recommendation.specs.map((spec, i) => (
                              <div key={i} className="flex items-start gap-3 bg-white/60 p-4 rounded-xl">
                                <CheckCircle2 className="text-blue-600 shrink-0" size={18} />
                                <span className="text-slate-700 font-medium">{spec}</span>
                              </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <button onClick={resetQuiz} className="flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 px-6 py-3">
                          <RotateCcw size={18} /> Làm lại Quiz
                        </button>
                        <a href="https://zalo.me/your-number" className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200">
                          Nhận báo giá ngay
                        </a>
                      </div>
                    </div>
                )}
              </div>
            </main>
        )}

        {activeTab === 'knowledge' && (
            <section className="bg-slate-50 py-12 px-4 animate-in slide-in-from-bottom-4 duration-500">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold mb-4">Cẩm Nang Thông Số</h2>
                  <p className="text-slate-500 text-lg">Mọi thứ bạn cần biết để trở thành chuyên gia chọn vợt.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  <KnowledgeCard
                      icon={<Zap className="text-blue-600" />}
                      title="Trọng lượng (U)"
                      content="Số U càng lớn, vợt càng nhẹ. 4U (80-84g) là tiêu chuẩn cho đa số người chơi phong trào. 3U dành cho người tay khỏe cần lực đầm."
                      color="border-blue-500"
                  />
                  <KnowledgeCard
                      icon={<Target className="text-emerald-600" />}
                      title="Điểm cân bằng"
                      content="Đo bằng mm từ cán. Vợt nặng đầu (>295mm) hỗ trợ tấn công, vợt nhẹ đầu (<285mm) hỗ trợ phòng thủ và phản tạt."
                      color="border-emerald-500"
                  />
                  <KnowledgeCard
                      icon={<Info className="text-amber-600" />}
                      title="Độ cứng đũa"
                      content="Đũa dẻo giúp trợ lực cho người mới chơi hoặc lực cổ tay trung bình. Đũa cứng dành cho vận động viên cần sự kiểm soát tuyệt đối."
                      color="border-amber-500"
                  />
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <BookOpen className="text-blue-600" /> Cách chọn mức căng vợt (Lbs)
                  </h3>
                  <div className="space-y-4 text-slate-600">
                    <p>• <strong>Người mới chơi:</strong> 9kg - 10kg (19-22 Lbs). Dây dẻo hơn giúp trợ lực, dễ làm quen.</p>
                    <p>• <strong>Người chơi phong trào:</strong> 10.5kg - 11.5kg (23-25 Lbs). Cân bằng giữa trợ lực và kiểm soát cầu.</p>
                    <p>• <strong>Bán chuyên/Chuyên nghiệp:</strong> {' > '} 12kg (26+ Lbs). Đòi hỏi lực cổ tay cực tốt, cầu đi rất chính xác.</p>
                  </div>
                </div>
              </div>
            </section>
        )}

        {activeTab === 'contact' && (
            <section className="py-24 px-4 max-w-4xl mx-auto animate-in fade-in zoom-in duration-500">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Liên Hệ Tư Vấn</h2>
                <p className="text-slate-500">Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ bạn 24/7</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center text-center group hover:bg-blue-600 transition-all duration-300">
                  <Phone size={40} className="text-blue-600 mb-4 group-hover:text-white" />
                  <h3 className="text-xl font-bold mb-2 group-hover:text-white">Hotline</h3>
                  <p className="text-slate-500 group-hover:text-blue-100">0900 000 000</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center text-center group hover:bg-blue-600 transition-all duration-300">
                  <MessageCircle size={40} className="text-blue-600 mb-4 group-hover:text-white" />
                  <h3 className="text-xl font-bold mb-2 group-hover:text-white">Zalo OA</h3>
                  <p className="text-slate-500 group-hover:text-blue-100">Badminton Hub OA</p>
                </div>
              </div>
            </section>
        )}

        {/* Floating Buttons */}
        <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
          <a href="tel:0900000000" className="bg-red-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all animate-bounce">
            <Phone size={24} />
          </a>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900 text-white pt-20 pb-10 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-6">Badminton Master</h3>
                <p className="text-slate-400 mb-8 max-w-sm">Giải pháp tư vấn chuyên nghiệp giúp bạn tìm thấy cây vợt định mệnh.</p>
                <div className="flex gap-4">
                  {/*<SocialIcon icon={<Facebook size={20} />} />*/}
                  {/*<SocialIcon icon={<Youtube size={20} />} />*/}
                  {/*<SocialIcon icon={<Instagram size={20} />} />*/}
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm text-slate-500">Dịch vụ</h4>
                <ul className="space-y-4 text-slate-400">
                  <li><button onClick={() => setActiveTab('quiz')} className="hover:text-white text-left">Tư vấn vợt</button></li>
                  <li><button onClick={() => setActiveTab('knowledge')} className="hover:text-white text-left">Kiến thức cầu lông</button></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm text-slate-500">Pháp lý</h4>
                <ul className="space-y-4 text-slate-400">
                  <li><a href="#" className="hover:text-white">Bảo mật</a></li>
                  <li><a href="#" className="hover:text-white">Điều khoản</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
              © 2024 Badminton Master Hub. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 hover:shadow-xl transition-all">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2 text-slate-800">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
);

const KnowledgeCard = ({ icon, title, content, color }) => (
    <div className={`bg-white p-8 rounded-3xl shadow-sm border-t-4 ${color} hover:shadow-xl transition-all duration-300`}>
      <div className="mb-6 p-3 bg-slate-50 inline-block rounded-2xl">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">{content}</p>
    </div>
);

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition-all">
      {icon}
    </a>
);

export default App;