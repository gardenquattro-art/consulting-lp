export function Footer() {
    return (
        <footer className="bg-slate-800 text-slate-300 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h3 className="text-white font-bold text-xl mb-2">Consulting LP</h3>
                        <p className="text-sm">
                            AI/DXを通じた「組織変革」コンサルティング
                        </p>
                    </div>
                    <div className="text-sm">
                        &copy; {new Date().getFullYear()} Consulting LP. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
