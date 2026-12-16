export default function StudentLibraryView() {
  return (
    <>
    {/* ================= VIEW 3: MY LIBRARY (STUDENT LIBRARY STATUS) ================= */}
    <div id="viewStudentLibrary" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-sage">Institutional Activity</span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-rosewood dark:text-white mt-1">My Library Desk</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Track your borrowed library books, due dates, library alerts, and fine history.</p>
            </div>
            
            <div className="bg-brand-sageLight dark:bg-brand-darkCard px-4 py-2 rounded-2xl border border-brand-sage/20 flex items-center gap-2 text-brand-sage font-bold text-xs">
                <span className="material-symbols-outlined text-base">verified_user</span> Free Institutional Borrowing
            </div>
        </header>

        {/* Student Library Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder">
                <div className="text-xs font-bold uppercase text-gray-500">Currently Borrowed</div>
                <div className="font-display font-bold text-3xl text-brand-rosewood dark:text-white mt-2" id="studentBorrowedCount">0 Books</div>
                <div className="text-[11px] font-medium text-brand-sage mt-1">Free 14-day borrowing active</div>
            </div>

            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder">
                <div className="text-xs font-bold uppercase text-gray-500">Library Alerts</div>
                <div className="font-display font-bold text-3xl text-brand-rosewood dark:text-white mt-2" id="studentAlertsCount">0 Alerts</div>
                <div className="text-[11px] font-medium text-brand-dustyRose mt-1">No alerts yet</div>
            </div>

            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder">
                <div className="text-xs font-bold uppercase text-gray-500">Library Fine Balance</div>
                <div className="font-display font-bold text-3xl text-brand-burgundy dark:text-brand-dustyRose mt-2" id="studentFineBalance">₹0</div>
                <div className="text-[11px] font-bold text-gray-500 mt-1" id="studentFineRate">Fine Rate: ₹5/day</div>
                <div className="text-[11px] font-medium text-gray-500 mt-1">Payable at Central Library Desk</div>
            </div>
        </div>

        {/* Note Banner explaining Rule 4 */}
        <div className="bg-brand-parchment dark:bg-brand-darkCard p-4 rounded-2xl border border-brand-rosewood/20 flex items-center gap-3 text-xs text-brand-rosewood dark:text-gray-200">
            <span className="material-symbols-outlined text-xl text-brand-gold flex-shrink-0">info</span>
            <span><b>Library Rules:</b> Library returns and fine settlements are managed physically at the Central Library Desk by the Librarian. Students view status and receive automated notifications.</span>
        </div>

        {/* Section 1: Active Borrowed Library Books */}
        <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-brand-rosewood dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-brand-sage">menu_book</span> Currently Borrowed Books
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="studentBorrowedBooksList">
                {/* Populated dynamically */}
            </div>
        </div>

        {/* Section 2: Library Notifications & Fine History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder space-y-4">
                <h4 className="font-display text-lg font-bold text-brand-rosewood dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-dustyRose">mark_email_unread</span> Library Alerts & Notices
                </h4>
                <div className="space-y-3" id="studentLibraryAlertsList">
                    {/* Dynamic */}
                </div>
            </div>

            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder space-y-4">
                <h4 className="font-display text-lg font-bold text-brand-rosewood dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-gold">history_edu</span> Borrowing & Fine History
                </h4>
                <div className="space-y-3" id="studentFineHistoryList">
                    {/* Dynamic */}
                </div>
            </div>

        </div>

    </div>
    </>
  );
}
