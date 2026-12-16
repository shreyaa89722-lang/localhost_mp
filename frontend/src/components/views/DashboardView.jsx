export default function DashboardView() {
  return (
    <>
    <div id="viewDashboard" className="view-panel hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header><span className="text-xs font-bold uppercase tracking-widest text-brand-dustyRose">Overview</span>
            <h1 className="font-display text-3xl font-bold text-brand-rosewood dark:text-white mt-1">Dashboard</h1>
            <p className="text-xs text-gray-500 mt-1">Your complete overview of Library and Rental activity.</p></header>
        <div id="dashboardHost"></div>
    </div>

    </>
  );
}
