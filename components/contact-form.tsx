import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function ContactForm() {
    return (
        <section className="py-20 bg-slate-50" id="contact">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">
                    <Card className="shadow-xl">
                        <CardHeader className="text-center">
                            <CardTitle className="text-3xl font-bold mb-2">お問い合わせ</CardTitle>
                            <CardDescription className="text-lg">
                                まずは現状の課題整理から。<br />
                                無料相談（30分）も実施中です。
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">お名前 / 貴社名 / 役職</Label>
                                    <Input id="name" placeholder="例：山田 太郎 / 〇〇株式会社 / 代表取締役" required />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">メールアドレス</Label>
                                    <Input id="email" type="email" placeholder="name@example.com" required />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="type">ご相談内容</Label>
                                    <select id="type" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                        <option value="">選択してください</option>
                                        <option value="org">組織変革について</option>
                                        <option value="ai">AIツール導入について</option>
                                        <option value="other">その他</option>
                                    </select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="message">お問い合わせ詳細</Label>
                                    <Textarea id="message" placeholder="具体的な課題やご質問があればご記入ください" className="min-h-[120px]" />
                                </div>

                                <Button type="submit" className="w-full text-lg py-6 bg-indigo-700 hover:bg-indigo-800">
                                    送信する
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
