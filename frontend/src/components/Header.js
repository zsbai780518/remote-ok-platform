import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-bold text-gray-900">RemoteOK</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              职位列表
            </Link>
            <Link href="/?type=full-time" className="text-gray-600 hover:text-gray-900 transition-colors">
              全职
            </Link>
            <Link href="/?type=part-time" className="text-gray-600 hover:text-gray-900 transition-colors">
              兼职
            </Link>
            <Link href="/?type=contract" className="text-gray-600 hover:text-gray-900 transition-colors">
              合同
            </Link>
            <Link href="/?type=freelance" className="text-gray-600 hover:text-gray-900 transition-colors">
              自由职业
            </Link>
          </nav>

          {/* Admin Link */}
          <div className="flex items-center space-x-4">
            <Link
              href="/admin"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              管理后台
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
