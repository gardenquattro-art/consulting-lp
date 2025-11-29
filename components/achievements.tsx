import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Clock, Users, ShoppingCart } from "lucide-react";

export function Achievements() {
    return (
        <section className="py-20 bg-slate-100 text-slate-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        成功事例・実績
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        「AI導入」と「組織変革」がもたらした具体的な成果
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Case 1 */}
                    <Card className="bg-white border-slate-200 text-slate-900">
                        <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-violet-400 bg-violet-400/10 px-3 py-1 rounded-full">製造業 A社 (300名)</span>
                            </div>
                            <CardTitle className="text-xl">熟練工への依存脱却と技能伝承</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4 text-sm text-slate-600">
                                <span className="font-bold text-slate-900">施策:</span> Larkによるナレッジ共有基盤 ＋ 評価制度刷新
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="bg-indigo-50 p-4 rounded-lg text-center">
                                    <Clock className="h-6 w-6 text-violet-400 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-slate-900 mb-1">30%</div>
                                    <div className="text-xs text-slate-600">リードタイム短縮</div>
                                </div>
                                <div className="bg-indigo-50 p-4 rounded-lg text-center">
                                    <Users className="h-6 w-6 text-violet-400 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-slate-900 mb-1">20%</div>
                                    <div className="text-xs text-slate-600">若手定着率向上</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Case 2 */}
                    <Card className="bg-white border-slate-200 text-slate-900">
                        <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-green-400 bg-green-400/10 px-3 py-1 rounded-full">小売業 B社 (150名)</span>
                            </div>
                            <CardTitle className="text-xl">EC売上向上と在庫適正化</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4 text-sm text-slate-600">
                                <span className="font-bold text-slate-900">施策:</span> BytePlusレコメンドAI ＋ データドリブン意思決定
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                                    <TrendingUp className="h-6 w-6 text-green-400 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-slate-900 mb-1">150%</div>
                                    <div className="text-xs text-slate-600">EC売上 (前年比)</div>
                                </div>
                                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                                    <ShoppingCart className="h-6 w-6 text-green-400 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-slate-900 mb-1">2倍</div>
                                    <div className="text-xs text-slate-600">在庫回転率改善</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
