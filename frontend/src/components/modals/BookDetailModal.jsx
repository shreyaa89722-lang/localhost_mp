export default function BookDetailModal() {
  return (
    <>
{/* MODAL 1: Book Details Modal */}
<div id="bookDetailModal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div className="bg-brand-ivory dark:bg-brand-darkSurface rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative border border-brand-rosewood/20 dark:border-brand-darkBorder shadow-2xl overflow-y-auto max-h-[90vh]">
        <button onClick={(e) => { window.closeModal?.('bookDetailModal') }} className="absolute top-5 right-5 text-gray-400 hover:text-brand-rosewood">
            <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <div id="bookDetailContent"></div>
    </div>
</div>
    </>
  );
}
