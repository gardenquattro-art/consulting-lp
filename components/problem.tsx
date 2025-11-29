import { AlertTriangle, MonitorX, Database, ArrowUpDown } from "lucide-react";

export function Problem() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 whitespace-nowrap">
                        御社のDXは、「ツール導入」だけで終わっていませんか？
                    </h2>
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-6 text-left rounded-r-lg mb-10">
                        <div className="flex items-start gap-4">
                            <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-amber-900 mb-2">IPA「DX動向2025」が指摘する「DXの壁」</h3>
                                <p className="text-amber-800 text-sm md:text-base">
                                    多くの日本企業が直面しているのは、既存業務の効率化のみに留まる<span className="font-bold">「内向き・部分最適」</span>な取り組みです。
                                    成果が出ている企業とそうでない企業の決定的な差は、<span className="font-bold underline">組織文化と意識変革</span>にあります。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {[
                        {
                            icon: MonitorX,
                            text: "最新ツールを入れたが、現場が使いこなせていない",
                        },
                        {
                            icon: Database,
                            text: "部署ごとの最適化が進み、全社的なデータ連携ができない",
                        },
                        {
                            icon: ArrowUpDown,
                            text: "経営層と現場の温度差が埋まらない",
                        },
                    ].map((item, index) => (
                        <div key={index} className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
                            <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <p className="font-medium text-slate-700">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
