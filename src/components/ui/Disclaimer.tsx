export default function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
      <h3 className="font-semibold text-amber-900 mb-3 text-sm">Disclaimer</h3>
      <div className="text-sm text-amber-800 space-y-2">
        <p>
          The information provided on this website is for educational and
          informational purposes only.
        </p>
        <p>
          IPO information may change based on company announcements or regulatory
          updates.
        </p>
        <p>
          We are not a SEBI-registered investment advisor, research analyst, or
          financial advisor. This website does not provide investment
          recommendations.
        </p>
        <p>
          Users should verify IPO details from official sources (NSE, BSE, SEBI)
          before making any investment decisions.
        </p>
      </div>
    </div>
  );
}
