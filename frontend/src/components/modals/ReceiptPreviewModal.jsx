export default function ReceiptPreviewModal() {
  return (
    <>
{/* MODAL 5: Printable Receipt Modal */}
<div id="receiptPreviewModal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div className="bg-brand-ivory dark:bg-brand-darkSurface rounded-3xl max-w-xl w-full p-6 sm:p-8 relative border border-brand-rosewood/20 shadow-2xl">
        <button onClick={(e) => { window.closeModal?.('receiptPreviewModal') }} className="absolute top-5 right-5 text-gray-400 hover:text-brand-rosewood">
            <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        <div id="printableInvoice" className="space-y-6 text-xs text-brand-rosewood dark:text-white">
            <div className="flex justify-between items-center border-b border-brand-rosewood/20 pb-4">
                <div>
                    <h2 className="font-display text-2xl font-bold">Book NEXUS</h2>
                    <p className="text-[10px] text-gray-500">Official Escrow Receipt</p>
                </div>
                <div className="text-right">
                    <span className="bg-brand-sage text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">VERIFIED</span>
                    <p className="font-mono font-bold mt-1" id="recTxnId">TXN-00124</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-brand-cream dark:bg-brand-darkCard p-4 rounded-xl">
                <div>
                    <span className="font-bold text-[10px] uppercase text-gray-500 block">Student</span>
                    <p className="font-bold" id="recStudentName">—</p>
                    <p id="recStudentRoll">—</p>
                </div>
                <div>
                    <span className="font-bold text-[10px] uppercase text-gray-500 block">Transaction Type</span>
                    <p className="font-bold" id="recTxnType">Rental Deposit Escrow</p>
                </div>
            </div>

            <div className="border border-brand-rosewood/20 rounded-xl p-4 flex justify-between items-center">
                <div>
                    <p className="font-bold text-sm" id="recBookTitle">Algorithms to Live By</p>
                    <p className="text-gray-500" id="recTxnDate">Sep 23, 2026</p>
                </div>
                <div className="text-right">
                    <span className="font-display font-bold text-2xl" id="recAmount">₹150</span>
                </div>
            </div>
        </div>

        <div className="pt-6 flex justify-end gap-3">
            <button onClick={(e) => { window.closeModal?.('receiptPreviewModal') }} className="px-4 py-2 text-xs font-bold text-gray-500">Close</button>
            <button onClick={(e) => { window.print() }} className="bg-brand-rosewood text-white text-xs font-bold px-5 py-2 rounded-full shadow">
                Print / Save PDF
            </button>
        </div>
    </div>
</div>
    </>
  );
}
