import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IP</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                Live<span className="text-blue-600">IPO</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm max-w-md">
              Track upcoming, open, closed, and recently listed IPOs in India.
              Stay informed about the Indian IPO market with real-time data and
              comprehensive IPO details.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-500 hover:text-blue-600">Home</Link></li>
              <li><Link href="/calendar" className="text-gray-500 hover:text-blue-600">IPO Calendar</Link></li>
              <li><Link href="/learn" className="text-gray-500 hover:text-blue-600">Learn About IPOs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.nseindia.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">NSE India</a></li>
              <li><a href="https://www.bseindia.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">BSE India</a></li>
              <li><a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">SEBI</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-400 text-xs">
            Disclaimer: Information provided is for educational and informational
            purposes only. We are not SEBI-registered advisors. Verify details
            from official sources before investing.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            &copy; 2026 LiveIPO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
