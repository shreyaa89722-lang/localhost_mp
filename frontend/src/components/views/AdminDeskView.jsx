export default function AdminDeskView() {
  return (
    <>
    <div id="viewAdminDesk" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <div className="inline-flex items-center gap-1.5 bg-brand-burgundy/10 text-brand-burgundy dark:text-brand-dustyRose px-3 py-1 rounded-full text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">security</span> Book NEXUS Admin & Pickup Controller
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-rosewood dark:text-white mt-2">Admin Control Desk</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Verify rental exchange OTPs at campus pickup center, view real identities, and manage payments and deposits.</p>
            </div>
        </header>

        {/* Admin Sub-Tabs */}
        <div className="flex flex-wrap bg-brand-cream dark:bg-brand-darkCard p-2 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder gap-2">
            <button onClick={(e) => { window.switchAdminTab?.('otp') }} id="adminTabBtnOtp" className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-rosewood text-white shadow-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">pin</span> Pickup Center OTP Verification
            </button>
            <button onClick={(e) => { window.switchAdminTab?.('privacy') }} id="adminTabBtnPrivacy" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">visibility</span> Real Student Identities Directory
            </button>
            <button onClick={(e) => { window.switchAdminTab?.('ledger') }} id="adminTabBtnLedger" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">receipt_long</span> Payments &amp; Deposits
            </button>
        </div>

        {/* ADMIN TAB 1: Pickup Center OTP Verification Module */}
        <div id="adminPanelOtp" className="admin-panel space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="font-display text-xl font-bold text-brand-rosewood dark:text-white">Pickup OTP Verification — Renting</h3>
                <span className="text-xs font-bold text-gray-500">Requires Admin Confirmation</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="adminOtpVerificationGrid">
                {/* Rendered dynamically */}
            </div>
        </div>

        {/* ADMIN TAB 2: Privacy Directory (Real Student Identities) */}
        <div id="adminPanelPrivacy" className="admin-panel hidden space-y-6">
            <div className="bg-brand-cream dark:bg-brand-darkCard p-4 rounded-2xl border border-brand-rosewood/15 text-xs text-gray-600 dark:text-gray-300">
                <b>Privacy Compliance Notice:</b> Renter and Owner identities are kept strictly anonymous on student rental screens (e.g. Owner #A47, Renter #B21). Only Administrators can inspect real identities below for audit and pickup center operations.
            </div>

            <div className="bg-brand-cream dark:bg-brand-darkCard rounded-2xl border border-brand-rosewood/15 overflow-hidden">
                <table className="w-full text-left text-xs">
                    <thead className="bg-brand-rosewood text-white uppercase font-bold">
                        <tr>
                            <th className="py-3 px-4">Anonymous ID</th>
                            <th className="py-3 px-4">Real Full Name</th>
                            <th className="py-3 px-4">Roll Number</th>
                            <th className="py-3 px-4">Department</th>
                            <th className="py-3 px-4">Campus Phone</th>
                            <th className="py-3 px-4">Campus Email</th>
                        </tr>
                    </thead>
                    <tbody id="adminPrivacyTableBody" className="divide-y divide-brand-rosewood/10 dark:divide-brand-darkBorder">
                        {/* Populated dynamically */}
                    </tbody>
                </table>
            </div>
        </div>

        {/* ADMIN TAB 3: Escrow Ledger */}
        <div id="adminPanelLedger" className="admin-panel hidden space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="font-display text-xl font-bold text-brand-rosewood dark:text-white">System Transactions Ledger</h3>
                <button onClick={(e) => { window.exportStatementCSV?.() }} className="bg-brand-rosewood text-white text-xs font-bold px-4 py-2 rounded-full shadow flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">download</span> Export CSV
                </button>
            </div>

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
                    <tbody id="adminLedgerTableBody" className="divide-y divide-brand-rosewood/10 dark:divide-brand-darkBorder">
                        {/* Populated dynamically */}
                    </tbody>
                </table>
            </div>
        </div>

    </div>

    </>
  );
}
