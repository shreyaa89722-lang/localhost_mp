export default function TransactionsView() {
  return (
    <>
    <div id="viewTransactions" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="flex justify-between items-end">
            <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-dustyRose">Financial Records</span>
                <h1 className="font-display text-3xl font-bold text-brand-rosewood dark:text-white mt-1">Transaction History</h1>
            </div>
            <button onClick={(e) => { window.exportStatementCSV?.() }} className="bg-brand-rosewood text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                Export Statement CSV
            </button>
        </header>

        <div className="bg-brand-cream dark:bg-brand-darkCard rounded-2xl border border-brand-rosewood/15 overflow-hidden">
            <table className="w-full text-left text-xs">
                <thead className="bg-brand-rosewood text-white uppercase font-bold">
                    <tr>
                        <th className="py-3 px-4">Txn ID</th>
                        <th className="py-3 px-4">Book Title</th>
                        <th className="py-3 px-4">Type</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Receipt</th>
                    </tr>
                </thead>
                <tbody id="studentTransactionsTableBody" className="divide-y divide-brand-rosewood/10 dark:divide-brand-darkBorder">
                    {/* Populated dynamically */}
                </tbody>
            </table>
        </div>
    </div>
    </>
  );
}
