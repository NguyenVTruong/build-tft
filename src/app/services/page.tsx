"use client";

import { Zap, ShieldCheck, Trophy, Phone } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            title: "Tư vấn chọn vợt",
            desc: "Phân tích lực cổ tay, lối chơi để chọn vợt phù hợp nhất.",
            icon: <Zap className="text-yellow-500" size={28} />,
        },
        {
            title: "Căng vợt giao tại nhà",
            desc: "Căng vợt bằng máy điện tử với độ chính xác cao.",
            icon: <ShieldCheck className="text-green-500" size={28} />,
        },
        {
            title: "Giặt, sửa giày thể thao",
            desc: "Cung cấp các dòng vợt từ Yonex, Lining, Victor.",
            icon: <Trophy className="text-amber-500" size={28} />,
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-28 px-4">
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-4">
                        Sản phẩm & Dịch vụ
                    </h1>
                    <p className="text-slate-500">
                        Những dịch vụ giúp bạn nâng cấp trình độ cầu lông
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 hover:shadow-xl transition-all"
                        >
                            <div className="mb-4">{item.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-slate-500 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <a
                        href="tel:0900000000"
                        className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg"
                    >
                        <Phone size={18} />
                        Liên hệ tư vấn
                    </a>
                </div>
            </div>
        </div>
    );
}