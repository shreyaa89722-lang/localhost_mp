export default function ProfileView() {
  return (
    <>
    {/* PROFILE (frontend only; data kept in memory) */}
    <div id="viewProfile" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div id="profileRoot"></div>
        <input type="file" id="profPhotoInput" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden" onChange={(e) => { window.profPhotoPick?.(e.currentTarget) }} />
    </div>
    </>
  );
}
