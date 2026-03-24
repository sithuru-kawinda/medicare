import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { DashboardModule } from "../pages/modules/DashboardModule";
import { FleetModule } from "../pages/modules/FleetModule";
import { MobileModule } from "../pages/modules/MobileModule";
import { BillingModule } from "../pages/modules/BillingModule";
import { InventoryModule } from "../pages/modules/InventoryModule";
import { OpdModule } from "../pages/modules/OpdModule";
import { NotificationModule } from "../pages/modules/NotificationModule";
import { NOTIF_DATA } from "../../data/mockData";

const MODULES = {
  overview: <DashboardModule />,
  fleet: <FleetModule />,
  mobile: <MobileModule />,
  billing: <BillingModule />,
  inventory: <InventoryModule />,
  opd: <OpdModule />,
  notif: <NotificationModule />,
};

const NAV_LABELS = {
  overview: "Dashboard", fleet: "Fleet & Admin", mobile: "Staff Mobile",
  billing: "Billing", inventory: "Inventory", opd: "OPD", notif: "Notifications",
};

export const AppShell = ({ onHome }) => {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const unreadCount = NOTIF_DATA.filter(n => !n.read).length;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div style={{ 
      display: "flex", 
      height: "100vh", 
      overflow: "hidden", 
      background: "var(--bg-primary)",
      position: "relative"
    }}>
      {/* Overlay for mobile */}
      {sidebarOpen && isMobile && (
        <div 
          onClick={closeSidebar}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 998,
            animation: "fadeIn 0.3s ease"
          }}
        />
      )}
      
      <Sidebar 
        active={active} 
        setActive={(id) => {
          setActive(id);
          if (isMobile) setSidebarOpen(false);
        }} 
        onHome={onHome} 
        unreadCount={unreadCount}
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onClose={closeSidebar}
      />
      
      <div style={{ 
        flex: 1, 
        display: "flex", 
        flexDirection: "column", 
        overflow: "hidden",
        width: isMobile ? "100%" : "auto"
      }}>
        <Header 
          activeLabel={NAV_LABELS[active]} 
          unreadCount={unreadCount} 
          onNotificationClick={() => setActive("notif")}
          onMenuClick={toggleSidebar}
          isMobile={isMobile}
        />
        <main style={{ 
          flex: 1, 
          overflowY: "auto", 
          padding: "clamp(12px, 3vw, 28px) clamp(12px, 4vw, 32px)",
          scrollBehavior: "smooth"
        }}>
          {MODULES[active]}
        </main>
      </div>
    </div>
  );
};