export default function ListBookModal() {
  return (
    <>
{/* MODAL 2: Add Book Modal (Library or Rental) */}
<div id="listBookModal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div className="bg-brand-ivory dark:bg-brand-darkSurface rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative border border-brand-rosewood/20 dark:border-brand-darkBorder shadow-2xl">
        <button onClick={(e) => { window.closeModal?.('listBookModal') }} className="absolute top-5 right-5 text-gray-400 hover:text-brand-rosewood">
            <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        
        <h3 className="font-display text-2xl font-bold text-brand-rosewood dark:text-white mb-1">List Book for Rental</h3>
        <p className="text-xs text-gray-500 mb-4">List your textbook for peer rentals with Book NEXUS pickup verification.</p>

        <form onSubmit={(e) => { window.handleListRentalSubmit?.(e) }} onInput={(e) => { window.nxListingPreviewUpdate?.() }} onChange={(e) => { window.nxListingPreviewUpdate?.() }} className="space-y-4 text-xs font-bold">
            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Title *</label>
                <input required id="newRentalTitle" type="text" maxLength={150} placeholder="e.g. Operating System Concepts" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Author *</label>
                    <input required id="newRentalAuthor" type="text" maxLength={150} placeholder="Silberschatz" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">ISBN (if available)</label>
                    <input id="newRentalIsbn" type="text" maxLength={20} placeholder="978-1119800361" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Genre *</label>
                    <select required id="newRentalGenre" onChange={(e) => { window.nxListingOther?.('Genre') }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" defaultValue="Academic & Textbooks"><option value="Academic & Textbooks">Academic & Textbooks</option><option value="Computer Science">Computer Science</option><option value="Science & Technology">Science & Technology</option><option value="Engineering">Engineering</option><option value="Business & Economics">Business & Economics</option><option value="Mathematics">Mathematics</option><option value="Science">Science</option><option value="History">History</option><option value="Philosophy & Psychology">Philosophy & Psychology</option><option value="Self-Help">Self-Help</option><option value="Fiction">Fiction</option><option value="Non-Fiction">Non-Fiction</option><option value="Mystery & Thriller">Mystery & Thriller</option><option value="Romance">Romance</option><option value="Fantasy & Science Fiction">Fantasy & Science Fiction</option><option value="Biography & Memoir">Biography & Memoir</option><option value="Poetry & Drama">Poetry & Drama</option><option value="Reference">Reference</option><option value="__other__">Other</option></select>
                    <input id="newRentalGenreOther" type="text" maxLength={40} minLength={2} placeholder="Enter genre" className="hidden mt-2 w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Academic Department *</label>
                    <select required id="newRentalDept" onChange={(e) => { window.nxListingOther?.('Dept') }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white"><option value="Computer Science">Computer Science</option><option value="Information Science">Information Science</option><option value="AI/ML">AI/ML</option><option value="CS&BS">CS&BS</option><option value="EEE">EEE</option><option value="EC">EC</option><option value="CIVIL">CIVIL</option><option value="MECHANICAL">MECHANICAL</option><option value="VLSI">VLSI</option><option value="__other__">Other</option></select>
                    <input id="newRentalDeptOther" type="text" maxLength={40} minLength={2} placeholder="Enter department" className="hidden mt-2 w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
            </div>

            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Description *</label>
                <textarea required id="newRentalDesc" rows={3} maxLength={500} placeholder="What the book covers and who it suits." className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white"></textarea>
            </div>

            <div className="grid grid-cols-3 gap-3">
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Edition</label>
                    <input id="newRentalEdition" type="text" maxLength={30} placeholder="10th Edition" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Publisher</label>
                    <input id="newRentalPublisher" type="text" maxLength={60} placeholder="Wiley" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Year</label>
                    <input id="newRentalYear" type="number" min="1900" max="2100" step="1" placeholder="2021" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Condition *</label>
                    <select required id="newRentalCondition" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" defaultValue="Good"><option value="New">New</option><option value="Like New">Like New</option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Fair">Fair</option></select>
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Copies Offered *</label>
                    <input required id="newRentalCopies" type="number" min="1" max="10" step="1" defaultValue="1" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Rental Price (₹/wk) *</label>
                    <input required id="newRentalPrice" type="number" min="1" max="10000" step="1" placeholder="45" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
                <div>
                    <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Refundable Deposit (₹) *</label>
                    <input required id="newRentalDeposit" type="number" min="0" max="100000" step="1" placeholder="100" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div>
            </div>

            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">First-week Discount (Optional)</label>
                <select id="newRentalOffer" onChange={(e) => { window.nxListingOther?.('Offer') }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white">
                    <option value="0">No discount</option>
                    <option value="30">30% off the first week</option>
                    <option value="40">40% off the first week</option>
                    <option value="50">50% off the first week</option>
                    <option value="custom">Custom Discount</option>
                </select>
                <input id="newRentalOfferCustom" type="number" min="1" max="95" step="1" placeholder="Enter % (1-95), e.g. 15" className="hidden mt-2 w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                <p className="mt-1 font-medium normal-case text-gray-500">You can also add, change or remove a discount later from My Listed Inventory. Discounts of 40% or more also appear under “Heavy discounts” in Campus Offers.</p>
            </div>

            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Offer (Optional)</label>
                <div id="newRentalOfferList" className="grid gap-2"></div>
                <p className="mt-1 font-medium normal-case text-gray-500">Choose from the current Book NEXUS offers shown on the Home Page. Offers are set by Book NEXUS; you can only attach them to your listing.</p>
            </div>

            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Cover Image * <span className="normal-case font-semibold text-brand-burgundy">(required)</span></label>
                <input id="newRentalCover" type="url" required aria-required="true" placeholder="Paste an image link (https://...)" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 dark:border-brand-darkBorder rounded-xl p-3 text-brand-rosewood dark:text-white" />
                <div className="mt-2 flex items-center gap-2 font-medium normal-case text-gray-500">
                    <label className="cursor-pointer underline font-bold text-brand-rosewood dark:text-white">Or upload an image<input id="newRentalCoverFile" type="file" accept="image/*" className="sr-only" onChange={(e) => { window.nxListingCoverFile?.(e.currentTarget) }} /></label>
                    <span id="newRentalCoverName"></span>
                </div>
                <p id="newRentalCoverErr" className="hidden mt-1 font-semibold normal-case text-brand-burgundy" role="alert"></p>
            </div>

            <div>
                <label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Listing Preview</label>
                <p className="mb-2 font-medium normal-case text-gray-500">This is how your book will appear to other users. It updates as you type; nothing is published until you submit.</p>
                <div id="listingPreviewHost" className="mx-auto" style={{ maxWidth: "260px" }}></div>
            </div>

            <div className="rounded-xl border border-brand-rosewood/15 bg-brand-cream dark:bg-brand-darkCard p-3 font-medium normal-case text-gray-600 dark:text-gray-300">
                <b className="block uppercase text-[11px] mb-1 text-brand-rosewood dark:text-white">Pickup Center</b>
                Book NEXUS Pickup Center. Drop-off and collection are verified there; Book NEXUS handles approval, OTPs and IDs.
            </div>

            <div className="rounded-xl border border-brand-rosewood/15 p-3 space-y-2">
                <p className="font-medium normal-case text-gray-600 dark:text-gray-300"><b className="text-brand-rosewood dark:text-white">Commission agreement.</b> Book NEXUS will retain a <span className="nx-cpct">10</span>% commission from the applicable rental amount for each completed rental transaction. The commission is calculated by Book NEXUS.</p>
                <label className="flex items-start gap-2 font-bold normal-case cursor-pointer">
                    <input required id="newRentalAgree" type="checkbox" className="mt-0.5" />
                    <span>I understand and agree to the <span className="nx-cpct">10</span>% Book NEXUS commission on completed rental transactions. <a href="#" onClick={(e) => { window.openPolicy?.('rental'); e.preventDefault() }} className="underline">View Student Rental Terms</a></span>
                </label>
            </div>

            <button type="submit" className="w-full bg-brand-rosewood text-white py-3 rounded-full shadow hover:bg-brand-rosewoodHover">
                Publish Rental Listing
            </button>
        </form>
    </div>
</div>
    </>
  );
}
