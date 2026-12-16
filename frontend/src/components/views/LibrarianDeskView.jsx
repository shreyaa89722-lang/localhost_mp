export default function LibrarianDeskView() {
  return (
    <>
    {/* ================= VIEW 5: LIBRARIAN DESK (AUTHORITY ONLY) ================= */}
    <div id="viewLibrarianDesk" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <div className="inline-flex items-center gap-1.5 bg-brand-sage/10 text-brand-sage px-3 py-1 rounded-full text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">local_library</span> Official Campus Librarian Portal
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-rosewood dark:text-white mt-2">Librarian Circulation Desk</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Manage library inventory, student records, return entries, overdue fines, and borrowing alerts.</p>
            </div>
        </header>

        {/* Librarian Sub-Tabs Toolbar */}
        <div className="flex flex-wrap bg-brand-cream dark:bg-brand-darkCard p-2 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder gap-2">
            <button onClick={(e) => { window.switchLibrarianTab?.('stock') }} id="libTabBtnStock" className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-rosewood text-white shadow-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">inventory_2</span> Library Stock Control
            </button>
            <button onClick={(e) => { window.switchLibrarianTab?.('returns') }} id="libTabBtnReturns" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">assignment_return</span> Record Library Return
            </button>
            <button onClick={(e) => { window.switchLibrarianTab?.('students') }} id="libTabBtnStudents" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">group</span> Student Library Directory
            </button>
            <button onClick={(e) => { window.switchLibrarianTab?.('alerts') }} id="libTabBtnAlerts" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">campaign</span> Send Library Alerts
            </button>
            <button onClick={(e) => { window.switchLibrarianTab?.('config') }} id="libTabBtnConfig" className="px-4 py-2 rounded-xl text-xs font-bold text-brand-rosewood dark:text-gray-300 hover:bg-brand-parchment flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">tune</span> Library Configuration
            </button>
        </div>

        {/* LIBRARIAN TAB 1: Library Stock Management */}
        <div id="libPanelStock" className="librarian-panel space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="font-display text-xl font-bold text-brand-rosewood dark:text-white">Institutional Books Inventory</h3>
                <button onClick={(e) => { window.openModal?.('addLibraryBookModal') }} className="bg-brand-rosewood hover:bg-brand-rosewoodHover text-white text-xs font-bold px-4 py-2 rounded-full shadow flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">add</span> + Add New Library Book
                </button>
            </div>

            <div className="bg-brand-cream dark:bg-brand-darkCard rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-brand-rosewood text-white uppercase font-bold">
                            <tr>
                                <th className="py-3 px-4">Book Title & Author</th>
                                <th className="py-3 px-4">Department</th>
                                <th className="py-3 px-4">Total Stock</th>
                                <th className="py-3 px-4">Available</th>
                                <th className="py-3 px-4">Stock Status</th>
                                <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="librarianStockTableBody" className="divide-y divide-brand-rosewood/10 dark:divide-brand-darkBorder">
                            {/* Populated dynamically */}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* LIBRARIAN TAB 2: Record Library Return */}
        <div id="libPanelReturns" className="librarian-panel hidden space-y-6">
            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder max-w-xl mx-auto space-y-4 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-sage text-white flex items-center justify-center">
                        <span className="material-symbols-outlined">assignment_return</span>
                    </div>
                    <div>
                        <h3 className="font-display text-lg font-bold text-brand-rosewood dark:text-white">Record Physical Book Return</h3>
                        <p className="text-xs text-gray-500">Student physically returns book to library desk.</p>
                    </div>
                </div>

                <form onSubmit={(e) => { window.handleLibrarianRecordReturn?.(e) }} className="space-y-4 pt-2">
                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Select Borrowed Book to Return *</label>
                        <select id="returnSelectBorrowedBook" className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-bold text-brand-rosewood dark:text-white focus:ring-0">
                            <option value="">No active borrowed books selected</option>
                        </select>
                    </div>

                    <div className="bg-brand-parchment dark:bg-brand-darkSurface p-4 rounded-xl text-xs space-y-1">
                        <div className="flex justify-between"><span>Borrower:</span> <b id="returnBorrowerName">—</b></div>
                        <div className="flex justify-between"><span>Due Date:</span> <b id="returnDueDate">—</b></div>
                        <div className="flex justify-between"><span>Calculated Overdue Fine:</span> <b className="text-brand-burgundy" id="returnCalculatedFine">₹0</b></div>
                    </div>

                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="returnCollectFineCheck" defaultChecked className="rounded text-brand-rosewood focus:ring-0 cursor-pointer" />
                        <label htmlFor="returnCollectFineCheck" className="text-xs font-bold text-brand-rosewood dark:text-white cursor-pointer">Confirm fine reviewed & added to student record</label>
                    </div>

                    <button type="submit" className="w-full bg-brand-sage text-white text-xs font-bold py-3 rounded-full shadow hover:bg-brand-sage/90">
                        Record Return & Sync Library Stock (+1 Available)
                    </button>
                </form>
            </div>
        </div>

        {/* LIBRARIAN TAB 3: Student Library Directory */}
        <div id="libPanelStudents" className="librarian-panel hidden space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="font-display text-xl font-bold text-brand-rosewood dark:text-white">Student Library Records</h3>
                <input type="text" id="studentSearchInput" onInput={(e) => { window.renderLibrarianStudentDirectory?.() }} placeholder="Search student by Roll No or Name..." className="bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl px-4 py-2 text-xs font-bold text-brand-rosewood dark:text-white w-64" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="librarianStudentGrid">
                {/* Dynamic */}
            </div>
        </div>

        {/* LIBRARIAN TAB 4: Send Library Alerts */}
        <div id="libPanelAlerts" className="librarian-panel hidden space-y-6">
            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder max-w-xl mx-auto space-y-4 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-dustyRose text-white flex items-center justify-center">
                        <span className="material-symbols-outlined">campaign</span>
                    </div>
                    <div>
                        <h3 className="font-display text-lg font-bold text-brand-rosewood dark:text-white">Send Library Alert Notice</h3>
                        <p className="text-xs text-gray-500">Notify student regarding due dates, overdue warnings, or fines.</p>
                    </div>
                </div>

                <form onSubmit={(e) => { window.handleSendLibraryAlert?.(e) }} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Target Student *</label>
                        <select id="alertTargetStudent" className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-bold text-brand-rosewood dark:text-white">
                            <option value="">Select a student...</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Alert Template *</label>
                        <select id="alertTemplateSelect" onChange={(e) => { window.applyAlertTemplate?.(e.currentTarget.value) }} className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-bold text-brand-rosewood dark:text-white">
                            <option value="Due in 2 Days">"2 days left before due date"</option>
                            <option value="Due Today">"Book due today! Please return to desk."</option>
                            <option value="Book Overdue">"Book Overdue — Fine accumulating."</option>
                            <option value="Fine Notice">"Fine Notice: Outstanding balance"</option>
                            <option value="Custom">Custom Message</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Alert Content Message *</label>
                        <textarea id="alertContentText" rows={3} defaultValue="Reminder: Your borrowed library book is due in 2 days. Please return it to the library desk to avoid fines." className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-medium text-brand-rosewood dark:text-white" />
                    </div>

                    <button type="submit" className="w-full bg-brand-rosewood text-white text-xs font-bold py-3 rounded-full shadow hover:bg-brand-rosewoodHover">
                        Send Notification to Student Desk
                    </button>
                </form>
            </div>
        </div>

        {/* LIBRARIAN TAB 5: Library Configuration */}
        <div id="libPanelConfig" className="librarian-panel hidden space-y-6">
            <div className="bg-brand-cream dark:bg-brand-darkCard p-6 rounded-2xl border border-brand-rosewood/15 dark:border-brand-darkBorder max-w-xl mx-auto space-y-4 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold text-white flex items-center justify-center">
                        <span className="material-symbols-outlined">tune</span>
                    </div>
                    <div>
                        <h3 className="font-display text-lg font-bold text-brand-rosewood dark:text-white">Library Policy Configuration</h3>
                        <p className="text-xs text-gray-500">Librarian editable borrowing period and daily fine rate.</p>
                    </div>
                </div>

                <form onSubmit={(e) => { window.handleSaveLibraryConfig?.(e) }} className="space-y-4 pt-2">
                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Standard Borrowing Period *</label>
                        <select id="configBorrowDays" className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-bold text-brand-rosewood dark:text-white" defaultValue="14">
                            <option value="7">7 Days</option>
                            <option value="14">14 Days (Default)</option>
                            <option value="21">21 Days</option>
                            <option value="30">30 Days</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-brand-rosewood dark:text-gray-200 uppercase mb-1">Daily Overdue Fine Rate (₹/day) *</label>
                        <input type="number" id="configFineRate" defaultValue="5" className="w-full bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-xs font-bold text-brand-rosewood dark:text-white" />
                    </div>

                    <button type="submit" className="w-full bg-brand-rosewood text-white text-xs font-bold py-3 rounded-full shadow hover:bg-brand-rosewoodHover">
                        Save Library Configuration
                    </button>
                </form>
            </div>
        </div>

    </div>

    </>
  );
}
