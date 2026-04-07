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
  CheckCircle2, User, UserCircle
} from 'lucide-react';

const App = () => {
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
    const isAttack = userAnswers.includes('attack') || userAnswers.includes('power');
    const isDefend = userAnswers.includes('defend') || userAnswers.includes('speed');

    if (isAttack) {
      return {
        title: "Vợt Thiên Công (Power Player)",
        description: "Bạn là một tay vợt thiên về sức mạnh, thích những cú đập cầu cắm sân và dồn ép đối thủ.",
        specs: [
          "Trọng lượng: 3U hoặc 4U (Nếu tay khỏe)",
          "Điểm cân bằng: 295mm - 305mm (Nặng đầu)",
          "Độ cứng: Cứng hoặc Rất cứng (Stiff)",
          "Khuyên dùng: Yonex Astrox, Victor Thruster, Lining Tectonic."
        ]
      };
    } else if (isDefend) {
      return {
        title: "Vợt Thiên Thủ (Speed & Control)",
        description: "Bạn là 'bức tường' vững chắc, thích phản tạt, điều cầu tinh tế và xử lý cầu nhanh trên lưới.",
        specs: [
          "Trọng lượng: 4U hoặc 5U (Siêu nhẹ)",
          "Điểm cân bằng: 280mm - 285mm (Nhẹ đầu)",
          "Độ cứng: Trung bình hoặc Dẻo (Flexible)",
          "Khuyên dùng: Yonex Nanoflare, Victor Auraspeed, Lining Windstorm."
        ]
      };
    } else {
      return {
        title: "Vợt Công Thủ Toàn Diện (All-Rounder)",
        description: "Bạn là mẫu người chơi linh hoạt, có thể xoay chuyển giữa tấn công và phòng thủ một cách nhịp nhàng.",
        specs: [
          "Trọng lượng: 4U (Cân bằng nhất)",
          "Điểm cân bằng: 290mm (Cân bằng)",
          "Độ cứng: Trung bình (Medium)",
          "Khuyên dùng: Yonex Arcsaber, Victor DriveX, Lining Calibar."
        ]
      };
    }
  };

  const recommendation = showResult ? getRecommendation() : null;

  return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden">
        {/* Header */}
        <header className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4 relative">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Kiến Tạo Lối Chơi <span className="text-blue-300">Hoàn Hảo</span>
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10 leading-relaxed">
              Hệ thống phân tích thông minh giúp bạn tìm ra cây vợt phù hợp nhất với phong cách và kỹ năng cá nhân.
            </p>
            <a
                href="#quiz"
                className="inline-flex items-center gap-2 bg-white text-blue-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl active:scale-95"
            >
              Bắt đầu Quiz ngay <ChevronRight size={20} />
            </a>
          </div>
          {/* Abstract background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
        </header>

        {/* Quiz Section */}
        <main id="quiz" className="max-w-4xl mx-auto py-20 px-4 scroll-mt-10">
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

                  <div className="grid grid-cols-1 gap-4">
                    {quizData[currentStep].options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSelection(opt.value)}
                            className="flex items-center justify-between p-6 rounded-2xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                        >
                          <div className="flex items-center gap-4">
                            {opt.icon && <div className="text-blue-500 group-hover:scale-110 transition-transform">{opt.icon}</div>}
                            <span className="text-lg font-semibold text-slate-700">{opt.text}</span>
                          </div>
                          <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </button>
                    ))}
                  </div>
                </div>
            ) : (
                <div className="p-8 md:p-16 animate-in fade-in zoom-in duration-500">
                  <div className="text-center mb-10">
                    <div className="inline-flex p-4 rounded-full bg-green-100 text-green-600 mb-4">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Phân Tích Hoàn Tất!</h2>
                    <p className="text-slate-500 mt-2 text-lg">Dựa trên lối chơi của bạn, đây là đề xuất từ chuyên gia:</p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8 md:p-10 mb-10 relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-blue-900 mb-4">{recommendation.title}</h3>
                      <p className="text-slate-700 mb-8 leading-relaxed text-lg italic border-l-4 border-blue-400 pl-4">
                        "{recommendation.description}"
                      </p>

                      <div className="space-y-4">
                        <h4 className="font-bold text-slate-800 uppercase tracking-widest text-sm">Thông số khuyến nghị:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {recommendation.specs.map((spec, i) => (
                              <div key={i} className="flex items-start gap-3 bg-white/60 p-4 rounded-xl">
                                <CheckCircle2 className="text-blue-600 shrink-0 mt-0.5" size={18} />
                                <span className="text-slate-700 font-medium">{spec}</span>
                              </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Zap className="absolute -bottom-10 -right-10 text-blue-200/20 w-40 h-40" />
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <button
                        onClick={resetQuiz}
                        className="flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 px-6 py-3 transition-colors"
                    >
                      <RotateCcw size={18} /> Làm lại Quiz
                    </button>
                    <a
                        href="https://zalo.me/your-number"
                        className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
                    >
                      <MessageCircle size={20} /> Chat Zalo Tư Vấn Ngay
                    </a>
                  </div>
                </div>
            )}
          </div>
        </main>

        {/* Knowledge Base */}
        <section className="bg-slate-100 py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Cẩm Nang Thông Số</h2>
              <p className="text-slate-500">Hiểu rõ cây vợt để nâng tầm đẳng cấp thi đấu</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
          </div>
        </section>

        {/* Floating Buttons */}
        <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
          <a
              href="tel:0900000000"
              className="bg-red-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all animate-bounce"
              title="Gọi ngay"
          >
            <Phone size={24} />
          </a>
          <a
              href="https://zalo.me/your-number"
              className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all"
              title="Chat Zalo"
          >
            <MessageCircle size={24} />
          </a>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900 text-white pt-20 pb-10 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-6">Badminton Master</h3>
                <p className="text-slate-400 mb-8 max-w-sm">
                  Chúng tôi cung cấp giải pháp tư vấn chuyên nghiệp giúp cộng đồng cầu lông Việt Nam tiếp cận với trang thiết bị phù hợp nhất.
                </p>
                <div className="flex gap-4">
                  {/*<SocialIcon icon={<Facebook size={20} />} />*/}
                  {/*<SocialIcon icon={<Youtube size={20} />} />*/}
                  {/*<SocialIcon icon={<Instagram size={20} />} />*/}
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-slate-500">Liên kết</h4>
                <ul className="space-y-4 text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">Về chúng tôi</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo hành</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Hướng dẫn mua hàng</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-slate-500">Hỗ trợ</h4>
                <p className="text-slate-400 mb-2">Hotline: 0900 000 000</p>
                <p className="text-slate-400">Email: contact@badminton.com</p>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
              © 2024 Badminton Master. Crafted with passion for players.
            </div>
          </div>
        </footer>
      </div>
  );
};

const KnowledgeCard = ({ icon, title, content, color }) => (
    <div className={`bg-white p-8 rounded-3xl shadow-sm border-t-4 ${color} hover:shadow-xl transition-all duration-300`}>
      <div className="mb-6 p-3 bg-slate-50 inline-block rounded-2xl">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">
        {content}
      </p>
    </div>
);

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 transition-all">
      {icon}
    </a>
);

export default App;