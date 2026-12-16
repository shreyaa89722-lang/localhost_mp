export default function AddLibraryBookModal() {
  return (
    <>
{/* MODAL 3: Add Library Book Modal (Librarian only) */}
<div id="addLibraryBookModal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div className="bg-brand-ivory dark:bg-brand-darkSurface rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative border border-brand-rosewood/20 dark:border-brand-darkBorder shadow-2xl">
        <button onClick={(e) => { window.closeModal?.('addLibraryBookModal') }} className="absolute top-5 right-5 text-gray-400 hover:text-brand-rosewood">
            <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        
        <h3 className="font-display text-2xl font-bold text-brand-rosewood dark:text-white mb-1">+ Add Library Stock</h3>
        <p className="text-xs text-gray-500 mb-4">Add new institutional book to university library collection.</p>

        <form onSubmit={(e) => { window.handleAddLibraryBookSubmit?.(e) }} className="space-y-4 text-xs font-bold">
            <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Cover *</label>
                <input required id="newLibCover" type="file" accept="image/*" onChange={(e) => { window.libCoverFile?.(e.currentTarget) }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" />
                <img id="newLibCoverPrev" alt="Cover preview" className="hidden mt-2 h-28 rounded-lg border border-brand-rosewood/20 object-cover" /></div>
            <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Book Title *</label><input required id="newLibTitle" type="text" placeholder="Title" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Author *</label><input required id="newLibAuthor" type="text" placeholder="Author" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">ISBN *</label><input required id="newLibIsbn" type="text" placeholder="978-…" maxLength={20} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Genre *</label><select required id="newLibGenre" onChange={(e) => { window.libAddOther?.('newLibGenre') }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white"><option value="">Select genre</option><option value="Academic &amp; Textbooks">Academic &amp; Textbooks</option><option value="Computer Science">Computer Science</option><option value="Science &amp; Technology">Science &amp; Technology</option><option value="Engineering">Engineering</option><option value="Business &amp; Economics">Business &amp; Economics</option><option value="Mathematics">Mathematics</option><option value="Science">Science</option><option value="History">History</option><option value="Philosophy &amp; Psychology">Philosophy &amp; Psychology</option><option value="Self-Help">Self-Help</option><option value="Fiction">Fiction</option><option value="Non-Fiction">Non-Fiction</option><option value="Mystery &amp; Thriller">Mystery &amp; Thriller</option><option value="Romance">Romance</option><option value="Fantasy &amp; Science Fiction">Fantasy &amp; Science Fiction</option><option value="Biography &amp; Memoir">Biography &amp; Memoir</option><option value="Poetry &amp; Drama">Poetry &amp; Drama</option><option value="Reference">Reference</option><option value="__other__">Other</option></select><input id="newLibGenreOther" type="text" maxLength={40} placeholder="Enter genre" className="hidden mt-2 w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Academic Department *</label><select required id="newLibDept" onChange={(e) => { window.libAddOther?.('newLibDept') }} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white"><option value="">Select department</option><option value="Computer Science">Computer Science</option><option value="Information Science">Information Science</option><option value="AI/ML">AI/ML</option><option value="CS&amp;BS">CS&amp;BS</option><option value="EEE">EEE</option><option value="EC">EC</option><option value="CIVIL">CIVIL</option><option value="MECHANICAL">MECHANICAL</option><option value="VLSI">VLSI</option><option value="__other__">Other</option></select><input id="newLibDeptOther" type="text" maxLength={40} placeholder="Enter department" className="hidden mt-2 w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Edition</label><input id="newLibEdition" type="text" placeholder="10th Edition" maxLength={30} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Publisher</label><input id="newLibPublisher" type="text" placeholder="Publisher" maxLength={60} className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Year</label><input id="newLibYear" type="number" placeholder="2021" min="1900" max="2100" step="1" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
            </div>
            <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Description</label><textarea id="newLibDesc" rows={3} maxLength={500} placeholder="What the book covers." className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white"></textarea></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Condition *</label><select required id="newLibCondition" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white"><option value="">Select condition</option><option value="Like New">Like New</option><option value="Excellent">Excellent</option><option value="Good">Good</option><option value="Fair">Fair</option></select></div>
                <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Total Copies *</label><input required id="newLibTotal" type="number" placeholder="e.g. 5" min="1" step="1" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" /></div>
            </div>
            <div><label className="block uppercase mb-1 text-gray-600 dark:text-gray-300">Library Location *</label>
                <div className="grid grid-cols-3 gap-3">
                    <input required id="newLibLoc1" type="text" maxLength={60} placeholder="Library" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" />
                    <input required id="newLibLoc2" type="text" maxLength={60} placeholder="Section" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" />
                    <input required id="newLibLoc3" type="text" maxLength={60} placeholder="Shelf / Rack" className="w-full bg-brand-cream dark:bg-brand-darkCard border border-brand-rosewood/20 rounded-xl p-3 text-brand-rosewood dark:text-white" />
                </div></div>
            <button type="submit" className="w-full bg-brand-rosewood text-white py-3 rounded-full shadow">
                Add to Library Catalog
            </button>
        </form>
    </div>
</div>
    </>
  );
}
