import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Brain, Users, Rocket, BarChart3 } from "lucide-react";

export function Services() {
    return (
        <section className="py-20 bg-slate-50" id="services">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        技術 × 組織の「両輪」アプローチ
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        最新のAI技術導入と、それを受け入れる組織文化の変革。<br />
                        この2つを同時に進めることで、持続的な成長を実現します。
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Technology */}
                    <Card className="border-t-4 border-t-indigo-600 shadow-lg">
                        <CardHeader>
                            <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 text-indigo-700">
                                <Brain className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-2xl mb-2">技術的優位性 (Technology)</CardTitle>
                            <CardDescription className="text-base">
                                グローバル水準のAI技術を、実戦配備する
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Lark 公式パートナー</h4>
                                <p className="text-slate-600 text-sm">
                                    組織のコラボレーションを加速する「Lark」の導入・定着支援。サイロ化した情報を統合し、意思決定のスピードを劇的に向上させます。
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">BytePlus 公式パートナー</h4>
                                <p className="text-slate-600 text-sm">
                                    世界最先端のAI技術（レコメンデーション、画像認識等）を提供する「BytePlus」を活用し、新たな顧客体験を創出します。
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Organization */}
                    <Card className="border-t-4 border-t-green-500 shadow-lg">
                        <CardHeader>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 text-green-600">
                                <Users className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-2xl mb-2">組織変革優位性 (Organization)</CardTitle>
                            <CardDescription className="text-base">
                                「人」と「文化」を変え、技術を成果に変える
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">チェンジマネジメント</h4>
                                <p className="text-slate-600 text-sm">
                                    新しい技術を受け入れるための「土壌」作り。抵抗勢力を巻き込み、変革の推進者へと変える心理的アプローチを実践します。
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">人事制度・評価設計</h4>
                                <p className="text-slate-600 text-sm">
                                    DX人材が正当に評価され、活躍できる制度設計支援。「挑戦」を称賛する組織文化への書き換えを行います。
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
