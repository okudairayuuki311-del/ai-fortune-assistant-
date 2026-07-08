"use client";

export function PrintableReport({
  children,
  printLabel,
}: {
  children: React.ReactNode;
  printLabel: string;
}) {
  return (
    <div className="bg-gray-200 print:bg-white min-h-screen py-8 print:py-0">
      <div className="no-print max-w-2xl mx-auto mb-4 px-4 flex justify-end">
        <button
          onClick={() => window.print()}
          className="rounded-xl bg-navy-800 text-gold-300 px-5 py-3 font-semibold shadow-sm hover:opacity-90"
        >
          {printLabel}
        </button>
      </div>
      {children}
    </div>
  );
}
