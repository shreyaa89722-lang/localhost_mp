import { useEffect, useRef } from 'react';
import Header from './components/Header';
import NotificationDrawer from './components/NotificationDrawer';
import Footer from './components/Footer';
import HomeView from './components/views/HomeView';
import BrowseView from './components/views/BrowseView';
import StudentLibraryView from './components/views/StudentLibraryView';
import StudentRentalsView from './components/views/StudentRentalsView';
import LibrarianDeskView from './components/views/LibrarianDeskView';
import AdminDeskView from './components/views/AdminDeskView';
import DashboardView from './components/views/DashboardView';
import TransactionsView from './components/views/TransactionsView';
import AdminDashboardView from './components/views/AdminDashboardView';
import ProfileView from './components/views/ProfileView';
import PolicyModal from './components/modals/PolicyModal';
import BookDetailModal from './components/modals/BookDetailModal';
import ListBookModal from './components/modals/ListBookModal';
import AddLibraryBookModal from './components/modals/AddLibraryBookModal';
import AuthModal from './components/modals/AuthModal';
import ReceiptPreviewModal from './components/modals/ReceiptPreviewModal';

export default function App() {
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    const base = window.location.protocol === 'file:' ? 'js/' : '/js/';
    const loadScriptSeq = (srcs) => {
      if (!srcs.length) return;
      const [src, ...rest] = srcs;
      const existing = Array.from(document.scripts).find((s) => s.getAttribute('src') === src);
      if (existing) {
        loadScriptSeq(rest);
        return;
      }
      const script = document.createElement('script');
      script.async = false;
      script.src = src;
      script.onload = () => loadScriptSeq(rest);
      script.onerror = () => loadScriptSeq(rest);
      document.head.appendChild(script);
    };

    const queue = [];
    if (!window.__nxLegacyLoaded) queue.push(base + 'legacyRuntime.js');
    if (!window.AuthRequests) queue.push(base + 'authRequests.js');
    if (!window.__bridgeLoaded) queue.push(base + 'bridge.js');
    loadScriptSeq(queue);
  }, []);

  return (
    <>
      <div
        id="toastContainer"
        className="fixed top-24 right-6 z-[100] flex flex-col gap-3 max-w-sm pointer-events-none"
      />
      <Header />
      <NotificationDrawer />
      <main className="flex-1 pt-24 pb-16">
        <HomeView />
        <BrowseView />
        <StudentLibraryView />
        <StudentRentalsView />
        <LibrarianDeskView />
        <AdminDeskView />
        <DashboardView />
        <TransactionsView />
        <AdminDashboardView />
        <ProfileView />
      </main>
      <Footer />
      <PolicyModal />
      <BookDetailModal />
      <ListBookModal />
      <AddLibraryBookModal />
      <AuthModal />
      <ReceiptPreviewModal />
    </>
  );
}
