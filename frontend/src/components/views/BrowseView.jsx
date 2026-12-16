export default function BrowseView() {
  return (
    <>
    {/* ================= VIEW 2: BOOK CATALOG (STUDENT & GENERAL) ================= */}
    <div id="viewBrowse" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <header className="cx-head">
            <span className="cx-eyebrow">Academic Repository</span>
            <h1 className="font-display">Explore Books Catalog</h1>
            <p>Browse free campus library stock and student textbook rentals.</p>
        </header>

        <div className="cx-layout">
            <div className="cx-main">
                <div className="cx-fbar">
                    <div className="cx-search">
                        <span className="material-symbols-outlined cx-search__i">search</span>
                        <input autoComplete="off" id="searchInput" onInput={(e) => { window.handleSearchInput?.(e.currentTarget.value) }} type="text" placeholder="Search by book title, author, department, or ISBN…" aria-label="Search the catalog" />
                        <button id="clearSearchBtn" onClick={(e) => { window.clearSearch?.() }} className="hidden cx-search__x" aria-label="Clear search"><span className="material-symbols-outlined">cancel</span></button>
                        <div id="searchSuggestions" className="search-dropdown absolute top-full left-0 w-full mt-2 bg-white dark:bg-brand-darkSurface border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-2xl shadow-2xl z-50 max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-brand-darkBorder"></div>
                    </div>
                    <div className="cx-frow">
                        <div className="cx-seg" id="cxSeg" role="group" aria-label="Book category"></div>
                        <div className="cx-fscroll" id="cxFScroll" role="toolbar" aria-label="Catalog filters"></div>
                    </div>
                    <div id="filterChipsContainer" className="cx-chips"></div>
                </div>

                <div className="cx-meta">
                    <span id="resultsCounterText" className="cx-count" aria-live="polite">Showing 0 books</span>
                    <div className="cx-sortwrap"><span className="cx-sortlab">Sort by:</span><span id="cxSortHost"></span></div>
                </div>

                <section id="nxForYou" className="fyb" hidden aria-label="For You">
                    <div className="fyb-head"><div><span className="fyb-eb"><span className="material-symbols-outlined">auto_awesome</span>Personalized</span><h2 className="fyb-h">For You</h2><p id="fySub">Picked based on your interests and activity.</p></div><button type="button" id="fyAdd" className="fyb-link" hidden onClick={(e) => { window.openProfile?.() }}>Add your interests<span className="material-symbols-outlined">arrow_forward</span></button></div>
                    <div className="fyb-strip" id="fyWrap" role="list"></div>
                </section>

                <div id="bookGrid" className="cx-grid"></div>
            </div>
        </div>
        <div id="cxPop" className="cx-pop" role="listbox" hidden></div>
    </div>
    </>
  );
}
