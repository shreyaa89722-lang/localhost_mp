export default function HomeView() {
  return (
    <>
    {/* ================= VIEW 1: LANDING / HOME ================= */}
    <div id="viewHome" className="view-panel max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Section (redesigned) */}
        <div className="nx-hero">
            <div className="nx-hero__copy">
                <span className="nx-eyebrow"><span className="material-symbols-outlined">school</span> Official Campus Book Network</span>
                <h1 className="nx-h1">Connecting College Library & Student Book Rentals.</h1>
                <p className="nx-lead">Borrow free textbooks directly from the university library stock or rent peer books securely through the official Book NEXUS pickup center.</p>
                <div className="nx-actions">
                    <button onClick={(e) => { window.switchNav?.('browse') }} className="nx-btn nx-btn--primary"><span className="material-symbols-outlined">local_library</span> Explore Free Library</button>
                    <button onClick={(e) => { window.nxExploreRentals?.() }} className="nx-btn nx-btn--ghost"><span className="material-symbols-outlined">handshake</span> Explore Student Rentals</button>
                </div>
            </div>
            <div className="nx-stage" id="nxHeroStage"></div>
        </div>
        {/* Trending shelf */}
        <section id="nxShelf">
            <div className="nx-sec-head"><div><span className="nx-eyebrow">Curated collection</span><h2 className="nx-h2" style={{ marginTop: "12px" }}>Trending on Campus</h2><p>Books currently finding their way through the campus.</p></div></div>
            <div className="nx-shelf" id="nxShelfRow"></div>
        </section>
        {/* Book showcase (layered gallery) */}
        <section id="nxGallery" aria-label="For You">
            <div className="nx-sec-head"><div><h2 className="nx-h2">For You</h2><p>Books picked for your interests and taste.</p></div></div>
            <div className="gx" id="gxStage" aria-label="Featured books"></div>
            <div className="gx-cap" id="gxCap" aria-live="off"></div>
            <div className="gx-bar">
                <div className="gx-ctl"><button type="button" className="gx-nav" id="gxPrev" aria-label="Previous book"><span className="material-symbols-outlined">arrow_back</span></button><div className="gx-dots" id="gxDots"></div><button type="button" className="gx-nav" id="gxNext" aria-label="Next book"><span className="material-symbols-outlined">arrow_forward</span></button></div>
                <button type="button" className="nx-btn nx-btn--primary gx-more" onClick={(e) => { window.nxExploreMore?.() }} aria-label="Explore more books in the catalog">Explore More<span className="material-symbols-outlined">arrow_forward</span></button>
            </div>
        </section>
        {/* Quick Stats */}
        <div className="nx-stats">
            <div><span className="nx-stat__n" id="homeTotalBooks">214</span><span className="nx-stat__l"><span className="material-symbols-outlined">menu_book</span>Total Catalogued</span></div>
            <div><span className="nx-stat__n" id="homeAvailableLibrary">142</span><span className="nx-stat__l"><span className="material-symbols-outlined">library_add_check</span>Free Library Stock</span></div>
            <div><span className="nx-stat__n" id="homeActiveRentals">38</span><span className="nx-stat__l"><span className="material-symbols-outlined">sell</span>Active Rentals</span></div>
            <div><span className="nx-stat__n">100%</span><span className="nx-stat__l"><span className="material-symbols-outlined">verified</span>OTP Verified Pickup</span></div>
        </div>
        {/* Campus Offers */}
        <section id="nxOffers">
            <div className="nx-sec-head"><div><span className="nx-eyebrow"><span className="material-symbols-outlined">redeem</span>Student perks</span><h2 className="nx-h2" style={{ marginTop: "12px" }}>Campus Offers</h2><p>A few good reasons to open a book this week.</p></div></div>
            <div className="nx-of">
                <article className="nx-of__card nx-of--feat" data-offer="first" role="link" tabIndex={0} aria-label="First rental offer: see eligible books">
                    <span className="nx-of__tag">New to renting</span>
                    <div className="nx-of__big"><b>₹0</b><span>service fee<br />on your first rental</span></div>
                    <h3>Your first rental, on us.</h3>
                    <p>Rent your first book from a fellow student without the service fee. Pickup is still OTP-verified at the Book NEXUS center.</p>
                    <div className="nx-of__tear">
                        <button type="button" className="nx-of__code" data-code="FIRSTREAD" onClick={(e) => { e.stopPropagation();window.nxCopyCode?.(e.currentTarget) }} aria-label="Copy code FIRSTREAD">FIRSTREAD<i>Copy</i></button>
                        <button type="button" className="nx-btn nx-btn--primary"><span className="material-symbols-outlined">handshake</span>Browse rentals</button>
                    </div>
                </article>
                <article className="nx-of__card nx-of--rent" data-offer="happy" role="link" tabIndex={0} aria-label="Happy rent week offer: see eligible books">
                    <span className="nx-of__tag">Happy rent week 🎉</span>
                    <div className="nx-of__price">₹40<small>/ week</small></div>
                    <h3>Textbooks that cost less than a chai a day.</h3>
                    <p>Weekly rentals from just ₹40. Return on time and your deposit comes back with a smile, plus your next week is on us.</p>
                    <div className="nx-spines" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
                    <div className="nx-of__shelfline" aria-hidden="true"></div>
                    <button type="button" className="nx-btn nx-btn--ghost">Grab the ₹40 picks<span className="material-symbols-outlined">arrow_forward</span></button>
                </article>
                <article className="nx-of__card nx-of--free" data-offer="bonus" role="link" tabIndex={0} aria-label="Bonus rental days offer: see eligible books">
                    <span className="nx-of__ic"><span className="material-symbols-outlined">more_time</span></span>
                    <h3>Bonus rental days!</h3>
                    <p>Rent any student-listed book and get 2 extra days, free.</p>
                    <button type="button" className="nx-of__link">See eligible books<span className="material-symbols-outlined">arrow_forward</span></button>
                </article>
                <article className="nx-of__card nx-of--bundle" data-offer="sale" role="link" tabIndex={0} aria-label="Heavy discounts offer: see discounted books">
                    <div className="nx-of__stamp" aria-hidden="true"><div><b>95%</b>off<br />sale</div></div>
                    <span className="nx-of__tag">Heavy discounts</span>
                    <h3 style={{ maxWidth: "12ch" }}>Up to 95% off, big steals.</h3>
                    <p>Selected student-listed textbooks are at heavy discounts on the first week’s rent. Grab them before they’re gone.</p>
                    <button type="button" className="nx-of__link">See discounted books<span className="material-symbols-outlined">arrow_forward</span></button>
                </article>
                <div className="nx-of__strip"><button type="button" id="nxOfferBell" className="nx-of__bell" onClick={(e) => { window.nxToggleOfferAlerts?.() }} aria-pressed="true" aria-label="Turn offer notifications off"><span className="material-symbols-outlined">notifications_active</span></button><span className="t" id="nxOfferStripText">Offer alerts are on. Every new offer lands in your notifications under “Offers”. Tap the bell to switch them off.</span><button type="button" className="nx-btn nx-btn--ghost" onClick={(e) => { window.toggleNotificationDrawer?.() }}>Open notifications</button></div>
            </div>
        </section>
        {/* How Book NEXUS Works Section */}
        <div className="nx-how">
            <div className="nx-sec-head"><div><span className="nx-eyebrow">Dual Access Model</span><h2 className="nx-h2" style={{ marginTop: "12px" }}>How Book NEXUS Works</h2><p>Seamlessly combining institutional library stock with controlled student rentals.</p></div></div>
            <div className="nx-duo">
                <article className="nx-panel nx-panel--lib">
                    <span className="nx-panel__no" aria-hidden="true">01</span>
                    <div className="nx-panel__head">
                        <span className="nx-panel__ic"><span className="material-symbols-outlined">account_balance</span></span>
                        <div><h3>100% Free Campus Library</h3><span className="nx-panel__tag">Controlled by College Librarian</span></div>
                    </div>
                    <ul className="nx-points">
                        <li><span className="material-symbols-outlined">check_circle</span><span>Check real-time stock availability online before visiting library.</span></li>
                        <li><span className="material-symbols-outlined">check_circle</span><span>Borrow books for free for the number of days set by the College Librarian.</span></li>
                        <li><span className="material-symbols-outlined">check_circle</span><span>Returns &amp; overdue fines managed exclusively by the Librarian.</span></li>
                    </ul>
                    <button onClick={(e) => { window.switchNav?.('browse') }} className="nx-btn nx-btn--primary nx-panel__cta">Browse Library Books Catalog →</button>
                </article>
                <article className="nx-panel nx-panel--rent">
                    <span className="nx-panel__no" aria-hidden="true">02</span>
                    <div className="nx-panel__head">
                        <span className="nx-panel__ic"><span className="material-symbols-outlined">storefront</span></span>
                        <div><h3>Controlled Student Rentals</h3><span className="nx-panel__tag">Anonymous &amp; Admin Verified</span></div>
                    </div>
                    <ul className="nx-points">
                        <li><span className="material-symbols-outlined">shield</span><span>Student identities remain private throughout the rental process, with personal details not exposed to the other party.</span></li>
                        <li><span className="material-symbols-outlined">pin</span><span>Physical exchange happens at the Book NEXUS campus pickup center.</span></li>
                        <li><span className="material-symbols-outlined">key</span><span>Dual OTP verification (Renter OTP &amp; Owner OTP) confirmed by Admin.</span></li>
                    </ul>
                    <button onClick={(e) => { window.nxExploreRentals?.() }} className="nx-btn nx-btn--ghost nx-panel__cta">Explore Student Rentals →</button>
                </article>
            </div>
        </div>

        {/* Featured Departments */}
        <section id="nxDepts">
            <div className="nx-sec-head"><div><span className="nx-eyebrow">Categorized Learning</span><h2 className="nx-h2" style={{ marginTop: "12px" }}>Explore by Academic Department</h2></div></div>
            <div className="nx-depts">
                <button onClick={(e) => { window.filterByGenreDirect?.('cs', 'Computer Science') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">terminal</span><span className="nx-dept__t"><b>Computer Science</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
                <button onClick={(e) => { window.filterByGenreDirect?.('eng', 'Engineering') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">engineering</span><span className="nx-dept__t"><b>Engineering</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
                <button onClick={(e) => { window.filterByGenreDirect?.('math', 'Mathematics') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">calculate</span><span className="nx-dept__t"><b>Mathematics</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
                <button onClick={(e) => { window.filterByGenreDirect?.('sci', 'Science') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">science</span><span className="nx-dept__t"><b>Science</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
                <button onClick={(e) => { window.filterByGenreDirect?.('bus', 'Business') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">show_chart</span><span className="nx-dept__t"><b>Business</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
                <button onClick={(e) => { window.filterByGenreDirect?.('lit', 'Literature') }} className="nx-dept"><span className="nx-dept__i material-symbols-outlined">menu_book</span><span className="nx-dept__t"><b>Literature</b></span><span className="nx-dept__go material-symbols-outlined">arrow_forward</span></button>
            </div>
        </section>

        {/* Closing band */}
        <div className="nx-cta"><div><span className="nx-eyebrow">Book NEXUS</span><h2 className="nx-h2" style={{ marginTop: "12px" }}>Step inside the library.</h2><p>Free campus borrowing and verified student rentals, together in one place.</p></div><div className="nx-actions"><button onClick={(e) => { window.switchNav?.('browse') }} className="nx-btn nx-btn--primary">Explore Free Library</button><button onClick={(e) => { window.nxExploreRentals?.() }} className="nx-btn nx-btn--ghost">Explore Student Rentals</button></div></div>
    </div>
    </>
  );
}
