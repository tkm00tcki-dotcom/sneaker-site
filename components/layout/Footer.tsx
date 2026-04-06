import Link from "next/link";

const footerLinks = [
  { href: "/sneakers", label: "スニーカー一覧" },
  { href: "/articles", label: "記事一覧" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-black text-lg tracking-tight text-white hover:opacity-70 transition-opacity"
            >
              SNKR<span className="text-gray-500">BASE</span>
            </Link>
            <p className="text-xs text-gray-500 mt-1">
              スニーカー情報メディア
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-4" aria-label="フッターナビゲーション">
            {footerLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} SNKRBASE. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            ※ 本サイトのリンクにはアフィリエイト広告が含まれる場合があります。
          </p>
        </div>
      </div>
    </footer>
  );
}
