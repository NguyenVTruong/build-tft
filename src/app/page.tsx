"use client";
import React, { useState, useMemo } from 'react';
import {
    Search,
    Trash2,
    Save,
    Plus,
    X,
    Users,
    TrendingUp,
    Zap,
    Star,
    LayoutGrid,
    Info,
    Sword,
    ShieldAlert,
    Wand2
} from 'lucide-react';

type Champ = {
    id: number;
    name: string;
    cost: number;
    traits: string[];
    img: string;
}

type TeamChamp = Champ & {
    instanceId: string;
    items: any[]; // hoặc Item[] nếu bạn có type Item
};
// type TeamChamp = {
//     name: string;
//     traits: string[];
//     instanceId: string;
//     items: any[];
//     cost: Cost;
//     img: string;
// };

type Cost = 1 | 2 | 3 | 4 | 5;

// Dữ liệu tướng Mùa 13: Into the Arcane
const CHAMPIONS_S17  = [
    { id: 1, name: "Rhaast", cost: 3, traits: ["Chuộc Tội"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_kayn_slay_square.tft_set17.webp" },
    { id: 2, name: "Tahm Kench", cost: 4, traits: ["Tiên Tri", "Đấu Sĩ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_tahmkench_square.tft_set17.webp" },
    { id: 3, name: "Graves", cost: 5, traits: ["Tối Tân"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_graves_square.tft_set17.webp" },
    { id: 4, name: "Shen", cost: 5, traits: ["Chiến Lũy", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_shen_square.tft_set17.webp" },
    { id: 5, name: "Vex", cost: 5, traits: ["U Sầu"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_vex_square.tft_set17.webp" },
    { id: 6, name: "Aurelion Sol", cost: 4, traits: ["Máy Móc", "Dẫn Truyền"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_aurelionsol_square.tft_set17.webp" },
    { id: 7, name: "Jhin", cost: 5, traits: ["Hắc Tinh", "Hủy Diệt", "Bắn Tỉa"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_jhin_square.tft_set17.webp" },
    { id: 8, name: "Kindred", cost: 4, traits: ["N.O.V.A.", "Thách Đấu"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_kindred_square.tft_set17.webp" },
    { id: 9, name: "Zed", cost: 5, traits: ["Thợ Săn Vũ Trụ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_zed_square.tft_set17.webp" },
    { id: 10, name: "Blitzcrank", cost: 5, traits: ["Tiệc Tùng", "Hành Tinh", "Tiên Phong"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_blitzcrank_square.tft_set17.webp" },

    { id: 11, name: "Talon", cost: 1, traits: ["Chiêm Tinh", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_talon_square.tft_set17.webp" },
    { id: 12, name: "Gwen", cost: 2, traits: ["Hành Tinh", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_gwen_square.tft_set17.webp" },
    { id: 13, name: "Veigar", cost: 1, traits: ["Tinh Linh Chuông", "Nhân Bản"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_veigar_square.tft_set17.webp" },
    { id: 14, name: "Poppy", cost: 1, traits: ["Tinh Linh Chuông", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_poppy_square.tft_set17.webp" },
    { id: 15, name: "Jinx", cost: 2, traits: ["Siêu Thú", "Thách Đấu"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_jinx_square.tft_set17.webp" },

    { id: 16, name: "Cho'Gath", cost: 1, traits: ["Hắc Tinh", "Đấu Sĩ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_chogath_square.tft_set17.webp" },
    { id: 17, name: "Ezreal", cost: 1, traits: ["Thời Không", "Bắn Tỉa"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_ezreal_square.tft_set17.webp" },
    { id: 18, name: "Sona", cost: 5, traits: ["Chỉ Huy", "Siêu Linh", "Du Mục"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_sona_square.tft_set17.webp" },
    { id: 19, name: "Nasus", cost: 1, traits: ["Hành Tinh", "Tiên Phong"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_nasus_square.tft_set17.webp" },
    { id: 20, name: "Caitlyn", cost: 1, traits: ["N.O.V.A.", "Định Mệnh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_caitlyn_square.tft_set17.webp" },

    { id: 21, name: "Bard", cost: 5, traits: ["Tinh Linh Chuông", "Dẫn Truyền"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_bard_square.tft_set17.webp" },
    { id: 22, name: "Briar", cost: 1, traits: ["Siêu Thú", "Tộc Thượng Cổ", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_briar_square.tft_set17.webp" },
    { id: 23, name: "Diana", cost: 3, traits: ["Thần Phán", "Thách Đấu"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_diana_square.tft_set17.webp" },
    { id: 24, name: "Zoe", cost: 2, traits: ["Thần Phán", "Dẫn Truyền"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_zoe_square.tft_set17.webp" },
    { id: 25, name: "Leona", cost: 1, traits: ["Thần Phán", "Tiên Phong"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_leona_square.tft_set17.webp" },

    { id: 26, name: "Riven", cost: 4, traits: ["Thời Không", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_riven_square.tft_set17.webp" },
    { id: 27, name: "Lulu", cost: 3, traits: ["Chiêm Tinh", "Nhân Bản"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_lulu_square.tft_set17.webp" },
    { id: 28, name: "Twisted Fate", cost: 1, traits: ["Chiêm Tinh", "Định Mệnh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_twistedfate_square.tft_set17.webp" },
    { id: 29, name: "Nami", cost: 4, traits: ["Hành Tinh", "Nhân Bản"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_nami_square.tft_set17.webp" },
    { id: 30, name: "Ornn", cost: 3, traits: ["Hành Tinh", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_ornn_square.tft_set17.webp" },

    { id: 31, name: "Samira", cost: 3, traits: ["Hành Tinh", "Bắn Tỉa"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_samira_square.tft_set17.webp" },
    { id: 32, name: "Teemo", cost: 1, traits: ["Hành Tinh", "Du Mục"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_teemo_square.tft_set17.webp" },
    { id: 33, name: "Master Yi", cost: 4, traits: ["Siêu Linh", "Toán Cướp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_masteryi_square.tft_set17.webp" },
    { id: 34, name: "Karma", cost: 4, traits: ["Hắc Tinh", "Viễn Chinh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_karma_square.tft_set17.webp" },
    { id: 35, name: "Corki", cost: 4, traits: ["Tinh Linh Chuông", "Định Mệnh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_corki_square.tft_set17.webp" },

    { id: 36, name: "Fizz", cost: 3, traits: ["Tinh Linh Chuông", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_fizz_square.tft_set17.webp" },
    { id: 37, name: "Fiora", cost: 5, traits: ["Song Đấu", "Siêu Thú", "Toán Cướp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_fiora_square.tft_set17.webp" },
    { id: 38, name: "Akali", cost: 2, traits: ["N.O.V.A.", "Toán Cướp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_akali_square.tft_set17.webp" },
    { id: 39, name: "Pyke", cost: 2, traits: ["Siêu Linh", "Viễn Chinh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_pyke_square.tft_set17.webp" },
    { id: 40, name: "Viktor", cost: 3, traits: ["Siêu Linh", "Dẫn Truyền"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_viktor_square.tft_set17.webp" },

    { id: 41, name: "Miss Fortune", cost: 3, traits: ["Xạ Thần"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_missfortune_square.tft_set17.webp" },
    { id: 42, name: "Morgana", cost: 5, traits: ["Ác Nữ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_morgana_square.tft_set17.webp" },
    { id: 43, name: "Pantheon", cost: 2, traits: ["Thời Không", "Đấu Sĩ", "Nhân Bản"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_pantheon_square.tft_set17.webp" },
    { id: 44, name: "LeBlanc", cost: 4, traits: ["Thần Phán", "Du Mục"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_leblanc_square.tft_set17.webp" },
    { id: 45, name: "Nunu & Willump", cost: 4, traits: ["Chiêm Tinh", "Tiên Phong"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_nunu_square.tft_set17.webp" },

    { id: 46, name: "Urgot", cost: 3, traits: ["Máy Móc", "Đấu Sĩ", "Toán Cướp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_urgot_square.tft_set17.webp" },
    { id: 47, name: "Kai'Sa", cost: 3, traits: ["Hắc Tinh", "Vô Pháp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_kaisa_square.tft_set17.webp" },
    { id: 48, name: "Illaoi", cost: 3, traits: ["Siêu Thú", "Tiên Phong", "Du Mục"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_illaoi_square.tft_set17.webp" },
    { id: 49, name: "Bel'Veth", cost: 2, traits: ["Tộc Thượng Cổ", "Thách Đấu", "Toán Cướp"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_belveth_square.tft_set17.webp" },
    { id: 50, name: "Rek'Sai", cost: 1, traits: ["Tộc Thượng Cổ", "Đấu Sĩ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_reksai_square.tft_set17.webp" },
    { id: 51, name: "Xayah", cost: 4, traits: ["Chiêm Tinh", "Bắn Tỉa"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_xayah_square.tft_set17.webp" },
    { id: 52, name: "Mordekaiser", cost: 2, traits: ["Hắc Tinh", "Dẫn Truyền", "Tiên Phong"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_mordekaiser_square.tft_set17.webp" },
    { id: 53, name: "Meepsie", cost: 2, traits: ["Tinh Linh Chuông", "Du Mục", "Viễn Chinh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_meepsie_square.tft_set17.webp" },
    { id: 54, name: "Lissandra", cost: 1, traits: ["Hắc Tinh", "Du Mục", "Nhân Bản"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_lissandra_square.tft_set17.webp" },
    { id: 55, name: "Milio", cost: 2, traits: ["Thời Không", "Định Mệnh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_milio_square.tft_set17.webp" },

    { id: 56, name: "Jax", cost: 2, traits: ["Chiêm Tinh", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_jax_square.tft_set17.webp" },
    { id: 57, name: "Gragas", cost: 2, traits: ["Siêu Linh", "Đấu Sĩ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_gragas_square.tft_set17.webp" },
    { id: 58, name: "Maokai", cost: 3, traits: ["N.O.V.A.", "Đấu Sĩ"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_maokai_square.tft_set17.webp" },
    { id: 59, name: "Aatrox", cost: 1, traits: ["N.O.V.A.", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_aatrox_square.tft_set17.webp" },
    { id: 60, name: "Rammus", cost: 4, traits: ["Tinh Linh Chuông", "Can Trường"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_rammus_square.tft_set17.webp" },

    { id: 61, name: "Gnar", cost: 2, traits: ["Tinh Linh Chuông", "Bắn Tỉa"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_gnar_square.tft_set17.webp" },
    { id: 62, name: "Aurora", cost: 3, traits: ["Siêu Thú", "Viễn Chinh"], img: "https://metatft.gg/wp-content/uploads/tft/16.8/champion/tft17_aurora_square.tft_set17.webp" }
];

// Danh sách trang bị phổ biến
const TFT_ITEMS = [
    { id: 'giap mau warmog', name: 'Giáp Máu Warmog', icon: <img decoding="async" className="aligncenter wp-image-3653 size-full"
                                                                 src='https://metatft.gg/wp-content/uploads/tft/16.8/items/tft_item_warmogsarmor.tft_set13.webp'
                                                                 alt="" width="48" height="48"/> },
    { id: 'vmct', name: 'Vương Miện Chiến Thuật', icon: <img decoding="async" className="aligncenter wp-image-3653 size-full"
                                                             src='https://metatft.gg/wp-content/uploads/tft/16.8/items/tft_item_forceofnature.tft_set13.webp'
                                                             alt="" width="48" height="48"/> },
    { id: 'bramble', name: 'Găng Bảo Thạch', icon: <img decoding="async" className="aligncenter wp-image-3653 size-full"
                                                        src='https://metatft.gg/wp-content/uploads/tft/16.8/items/tft_item_jeweledgauntlet.tft_set13.webp'
                                                        alt="" width="48" height="48"/> }
];

const MAX_TEAM_SIZE = 10;

function Sparkles({ size, className }: { size?: number; className?: string }) {
    return <Star size={size} className={className} />;
}

export default function App() {
    const [team, setTeam] = useState<TeamChamp[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [costFilter, setCostFilter] = useState("all");
    const [savedTeams, setSavedTeams] = useState([]);
    const [selectedChampId, setSelectedChampId] = useState<string | null>(null);

    // Thêm tướng vào đội hình
    const addToTeam = (champ: Champ) => {
        if (team.length < MAX_TEAM_SIZE) {
            setTeam([...team, {
                ...champ,
                // eslint-disable-next-line react-hooks/purity
                instanceId: Math.random().toString(36).substr(2, 9),
                items: []
            }]);
        }
    };

    // Xóa tướng khỏi đội hình
    const removeFromTeam = (instanceId: string) => {
        setTeam(team.filter(c => c.instanceId !== instanceId));
        if (selectedChampId === instanceId) setSelectedChampId(null);
    };

    // Quản lý trang bị cho tướng
    const addItemToChamp = (instanceId: string, item: any) => {
        setTeam(team.map(c => {
            if (c.instanceId === instanceId && c.items.length < 3) {
                return { ...c, items: [...c.items, item] };
            }
            return c;
        }));
    };

    const removeItemFromChamp = (instanceId: string, itemIdx: any) => {
        setTeam(team.map(c => {
            if (c.instanceId === instanceId) {
                const newItems = [...c.items];
                newItems.splice(itemIdx, 1);
                return { ...c, items: newItems };
            }
            return c;
        }));
    };

    // Tính toán Tộc Hệ
    const activeSynergies: [string, number][] = useMemo(() => {
        const uniqueNames = new Set<string>();
        const counts: Record<string, number> = {};

        team.forEach((champ: TeamChamp) => {
            if (!uniqueNames.has(champ.name)) {
                uniqueNames.add(champ.name);

                champ.traits.forEach((trait: string) => {
                    counts[trait] = (counts[trait] || 0) + 1;
                });
            }
        });

        return Object.entries(counts).sort(
            (a: [string, number], b: [string, number]) => b[1] - a[1]
        );
    }, [team]);

    const stats = useMemo(() => {
        const totalCost = team.reduce((acc, curr) => acc + curr.cost, 0);
        return {
            count: team.length,
            avgCost: team.length ? (totalCost / team.length).toFixed(1) : 0
        };
    }, [team]);

    const filteredChampions: Champ[] = useMemo(() => {
        return CHAMPIONS_S17.filter(c => {
            const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.traits.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCost = costFilter === "all" || c.cost === parseInt(costFilter);
            return matchesSearch && matchesCost;
        });
    }, [searchQuery, costFilter]);

    const getCostColor = (cost: Cost) => {
        const colors: Record<Cost, string> = {
            1: 'border-slate-400',
            2: 'border-green-500',
            3: 'border-blue-500',
            4: 'border-purple-500',
            5: 'border-yellow-500',
        };

        return colors[cost];
    };

    const selectedChamp = team.find(c => c.instanceId === selectedChampId);

    return (
        <div className="min-h-screen bg-[#050505] text-slate-100 font-sans">
            <header className="sticky top-0 z-50 border-b border-indigo-900/30 bg-black/80 backdrop-blur-xl">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]">
                            <Zap className="text-white fill-current w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black tracking-tighter uppercase italic">TFT Mùa 17</h1>
                            <p className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase"></p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setTeam([])} className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-all">
                            <Trash2 size={20} />
                        </button>
                        <button className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20">
                            Lưu đội hình
                        </button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Cột trái: Tộc Hệ & Trang bị */}
                <aside className="lg:col-span-3 space-y-6">
                    <div className="bg-slate-900/20 rounded-3xl border border-indigo-900/20 p-6 backdrop-blur-sm shadow-xl">
                        <h2 className="flex items-center gap-2 font-black text-xs uppercase tracking-widest mb-6 text-indigo-400">
                            <Users size={16} /> Kích hoạt tộc hệ
                        </h2>
                        <div className="space-y-2">
                            {activeSynergies.length > 0 ? (
                                activeSynergies.map(([trait, count]) => (
                                    <div key={trait} className="flex justify-between items-center p-3 rounded-2xl bg-indigo-950/20 border border-indigo-500/10">
                                        <span className="text-xs font-bold">{trait}</span>
                                        <span className="bg-indigo-600 text-[10px] px-2 py-1 rounded-lg font-black">{count}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-600 text-xs text-center italic py-4">Chưa có tộc hệ</p>
                            )}
                        </div>
                    </div>

                    {/* Panel Build Đồ */}
                    {selectedChamp && (
                        <div className="bg-slate-900/30 rounded-3xl border-2 border-indigo-500/50 p-6 backdrop-blur-md shadow-[0_0_30px_rgba(79,70,229,0.1)] animate-in fade-in slide-in-from-left-4 duration-300">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-black text-xs uppercase tracking-widest text-yellow-500">Trang bị: {selectedChamp.name}</h3>
                                <button onClick={() => setSelectedChampId(null)}><X size={16} /></button>
                            </div>
                            <div className="flex justify-center gap-2 mb-6">
                                {[0, 1, 2].map(idx => (
                                    <div key={idx} className="w-12 h-12 bg-black/60 border border-indigo-900/40 rounded-xl flex items-center justify-center relative">
                                        {selectedChamp.items[idx] ? (
                                            <>
                                                <div className={`w-full h-full ${selectedChamp.items[idx].color} rounded-xl flex items-center justify-center text-white`}>
                                                    {selectedChamp.items[idx].icon}
                                                </div>
                                                <button
                                                    onClick={() => removeItemFromChamp(selectedChamp.instanceId, idx)}
                                                    className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5"
                                                >
                                                    <X size={8} />
                                                </button>
                                            </>
                                        ) : (
                                            <Plus size={14} className="text-indigo-900/30" />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {TFT_ITEMS.map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => addItemToChamp(selectedChamp.instanceId, item)}
                                        disabled={selectedChamp.items.length >= 3}
                                        className={`p-2 rounded-xl border border-indigo-900/20 bg-indigo-950/20 hover:bg-indigo-500/20 transition-all flex flex-col items-center gap-1 ${selectedChamp.items.length >= 3 ? 'opacity-30 cursor-not-allowed' : ''}`}
                                    >
                                        <div
                                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-white`}>
                                        {/*<div*/}
                                        {/*    className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center text-white`}>*/}
                                            {item.icon}
                                        </div>
                                        <span
                                            className="text-[8px] font-bold text-center leading-tight line-clamp-1">{item.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>

                {/* Cột giữa: Bàn cờ */}
                <div className="lg:col-span-6 space-y-8">
                    <div className="bg-indigo-950/10 rounded-[3.5rem] p-10 border border-indigo-500/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-5" />
                        <div className="grid grid-cols-5 gap-4 relative z-10">
                            {Array.from({ length: MAX_TEAM_SIZE }).map((_, i) => {
                                const champ = team[i];
                                return (
                                    <div
                                        key={i}
                                        onClick={() => {
                                            if (!champ) return;
                                            setSelectedChampId(champ.instanceId);
                                        }}
                                        className={`aspect-square bg-black/40 border-2 border-dashed border-indigo-900/30 rounded-3xl flex items-center justify-center relative group transition-all cursor-pointer ${champ && selectedChampId === champ.instanceId ? 'border-indigo-400 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'hover:border-indigo-500/50'}`}
                                    >
                                        {champ ? (
                                            <div className="w-full h-full relative p-1">
                                                <img src={champ.img} alt={champ.name} className="w-full h-full object-cover rounded-2xl opacity-90" />
                                                <div className={`absolute inset-0 border-2 rounded-2xl ${getCostColor(champ.cost as Cost)} pointer-events-none`} />

                                                {/* Hiển thị item nhỏ chân tướng */}
                                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-0.5">
                                                    {champ.items.map((item, idx) => (
                                                        <div key={idx} className={`w-3 h-3 ${item.color} rounded-[2px] border border-black shadow-sm flex items-center justify-center text-[6px]`}>
                                                            {item.icon}
                                                        </div>
                                                    ))}
                                                </div>

                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (!champ) return;
                                                        removeFromTeam(champ.instanceId);
                                                    }}
                                                    className="absolute -top-1 -right-1 w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:bg-red-500 z-20"
                                                >
                                                    <X size={14} />
                                                </button>
                                                <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[8px] py-1 text-center font-black uppercase rounded-b-2xl">
                                                    {champ.name}
                                                </div>
                                            </div>
                                        ) : (
                                            <Plus className="text-indigo-900/50 group-hover:text-indigo-500" />
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <div className="text-center mt-6">
                            <p className="text-indigo-400/40 text-[10px] font-bold uppercase tracking-[0.3em]">Nhấn vào tướng để chọn trang bị</p>
                        </div>
                    </div>

                    {/* Selector */}
                    <div className="bg-slate-900/30 rounded-[2.5rem] border border-indigo-900/20 flex flex-col h-[500px] shadow-2xl">
                        <div className="p-6 border-b border-indigo-900/20 flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-grow">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500" size={20} />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Tìm kiếm..."
                                    className="w-full bg-black/50 border border-indigo-900/40 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-indigo-500 transition-all text-sm outline-none"
                                />
                            </div>
                            <select
                                value={costFilter}
                                onChange={(e) => setCostFilter(e.target.value)}
                                className="bg-black/50 border border-indigo-900/40 rounded-2xl px-6 py-3 text-xs font-black"
                            >
                                <option value="all">Tất cả giá</option>
                                {[1,2,3,4,5].map(v => <option key={v} value={v}>{v} Vàng</option>)}
                            </select>
                        </div>

                        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 overflow-y-auto custom-scrollbar">
                            {filteredChampions.map(champ => (
                                <button
                                    key={champ.id}
                                    onClick={() => addToTeam(champ)}
                                    className="group bg-black/40 border border-indigo-900/20 rounded-2xl p-2 hover:border-indigo-500 transition-all active:scale-95"
                                >
                                    <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 relative">
                                        <img src={champ.img} alt={champ.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute top-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-[8px] font-black text-yellow-500">
                                            {champ.cost}V
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-slate-400 line-clamp-1">{champ.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Cột phải: Đã lưu */}
                <aside className="lg:col-span-3">
                    <div className="bg-slate-900/20 rounded-3xl border border-indigo-900/20 p-6 h-full shadow-xl">
                        <h2 className="flex items-center gap-2 font-black text-xs uppercase tracking-widest mb-6 text-emerald-400">
                            <TrendingUp size={16} /> Thông số đội hình
                        </h2>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Số tướng:</span>
                                <span className="font-black">{stats.count}/{MAX_TEAM_SIZE}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Vàng TB:</span>
                                <span className="font-black text-yellow-500">{stats.avgCost} V</span>
                            </div>
                            <div className="pt-4 border-t border-indigo-900/10">
                                <p className="text-[10px] text-slate-500 italic">Mẹo: Chọn những tướng có cùng tộc hệ để kích hoạt sức mạnh ẩn!</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </main>

            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(79, 70, 229, 0.2); border-radius: 10px; }
            `}</style>
        </div>
    );
}