export default function StudentRentalsView() {
  return (
    <>
    {/* ================= VIEW 4: STUDENT RENTALS MARKETPLACE ================= */}
    <div id="viewStudentRentals" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-dustyRose">Student Marketplace</span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-rosewood dark:text-white mt-1">Student Rentals</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Rent textbooks directly from fellow students with pickup center verification.</p>
            </div>

            <button onClick={(e) => { window.openModal?.('listBookModal') }} className="bg-brand-rosewood hover:bg-brand-rosewoodHover text-white text-xs font-bold px-6 py-3 rounded-full transition-all shadow-md flex items-center gap-2">
                <span className="material-symbols-outlined text-base">add_circle</span> List a Book for Rental
            </button>
        </header>

        {/* Sub-Tabs Navigation for Student Rentals */}
        <div className="flex flex-wrap border-b border-brand-rosewood/15 gap-2" id="rentalsSubTabsNav">
            <button id="subTabBtnBrowseRent" onClick={(e) => { window.switchRentalsSubTab?.('browseRent') }} className="py-3 px-5 text-xs font-bold border-b-2 border-brand-rosewood text-brand-rosewood dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-base">storefront</span> Browse Rental Listings
            </button>
            <button id="subTabBtnMyRentals" onClick={(e) => { window.switchRentalsSubTab?.('myRentals') }} className="py-3 px-5 text-xs font-bold border-b-2 border-transparent text-gray-500 hover:text-brand-rosewood flex items-center gap-2">
                <span className="material-symbols-outlined text-base">timeline</span> My Rentals & OTPs (<span id="countMyRentals">0</span>)
            </button>
            <button id="subTabBtnMyListings" onClick={(e) => { window.switchRentalsSubTab?.('myListings') }} className="py-3 px-5 text-xs font-bold border-b-2 border-transparent text-gray-500 hover:text-brand-rosewood flex items-center gap-2">
                <span className="material-symbols-outlined text-base">collections_bookmark</span> My Listed Inventory (<span id="countMyListings">1</span>)
            </button>
        </div>

        {/* SUB-TAB 1: Browse Rental Listings */}
        <div id="subTabPanelBrowseRent" className="rentals-sub-panel space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="rentalMarketplaceGrid">
                {/* Populated dynamically */}
            </div>
        </div>

        {/* SUB-TAB 2: My Active Rentals & Timeline OTPs */}
        <div id="subTabPanelMyRentals" className="rentals-sub-panel hidden space-y-6">
            <div className="space-y-6" id="myRentalsTimelineContainer">
                {/* Rendered dynamically with step timelines and Renter OTP / Owner OTP cards */}
            </div>
        </div>

        {/* SUB-TAB 3: My Listed Books Inventory */}
        <div id="subTabPanelMyListings" className="rentals-sub-panel hidden space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="myListingsContainer">
                {/* Rendered dynamically */}
            </div>
        </div>

    </div>
    </>
  );
}
