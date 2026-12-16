export default function NotificationDrawer() {
  return (
    <>
{/* Notification Center Drawer */}
<div id="notificationDrawer" className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-brand-ivory dark:bg-brand-darkSurface shadow-2xl border-l border-brand-rosewood/20 dark:border-brand-darkBorder transform translate-x-full transition-transform duration-300 flex flex-col">
    <div className="p-5 border-b border-brand-rosewood/10 dark:border-brand-darkBorder flex justify-between items-center bg-brand-parchment/60 dark:bg-brand-darkCard">
        <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-brand-rosewood dark:text-brand-dustyRose">notifications_active</span>
            <h3 className="font-bold text-base text-brand-rosewood dark:text-white">Notifications Center</h3>
        </div>
        <button onClick={(e) => { window.toggleNotificationDrawer?.() }} className="text-gray-500 hover:text-brand-rosewood p-1">
            <span className="material-symbols-outlined text-xl">close</span>
        </button>
    </div>
    
    <div className="p-4 border-b border-brand-rosewood/10 flex justify-between items-center text-xs">
        <span className="font-semibold text-gray-500" id="notifCountText">3 Notifications</span>
        <button onClick={(e) => { window.clearAllNotifications?.() }} className="text-brand-rosewood dark:text-brand-dustyRose font-bold hover:underline">Clear All</button>
    </div>

    <div className="flex-1 overflow-y-auto p-4 space-y-3" id="notificationsList">
        {/* Populated dynamically */}
    </div>
</div>
    </>
  );
}
