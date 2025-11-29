import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
      <div className="container relative mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
          「内向きDX」から脱却し、<br className="hidden md:block" />
          真の<span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">「バリューアップ」</span>へ。
        </h1>
        <p className="text-lg md:text-xl text-slate-700 mb-10 max-w-2xl mx-auto">
          AI技術導入と組織変革の「両輪」で、<br className="md:hidden" />
          中堅・中小企業の企業価値を最大化する。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-indigo-700 hover:bg-indigo-800 text-white text-lg px-8 py-6 h-auto">
            組織変革コンサルティング資料を請求
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="bg-transparent text-slate-900 border-slate-900 hover:bg-slate-900 hover:text-white text-lg px-8 py-6 h-auto">
            無料相談を申し込む
          </Button>
        </div>
      </div>
    </section>
  );
}
