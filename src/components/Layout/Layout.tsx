import { ReactNode, useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Wallet,
  Receipt,
  User,
  X,
  Heart,
  Bell,
  Copy,
  Check,
} from "lucide-react";
import styles from "./Layout.module.css";
import { useUser } from "../../contexts/UserContext";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const { userData } = useUser();

  // Check if device is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const navItems = [
    { path: "/dashboard", icon: Wallet, label: "Wallet", shortLabel: "Wallet" },
    {
      path: "/transactions",
      icon: Receipt,
      label: "Transactions",
      shortLabel: "History",
    },
    { path: "/profile", icon: User, label: "Profile", shortLabel: "Profile" },
  ];

  const getPageTitle = () => {
    const route = navItems.find((item) => item.path === location.pathname);
    return route ? route.label : "AI Girlfriend Dashboard";
  };

  const closeSidebar = () => setSidebarOpen(false);

  const handleCopyReferral = () => {
    if (userData?.referral_code) {
      navigator.clipboard.writeText(userData.referral_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Close sidebar when clicking outside (mobile)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isMobile &&
        sidebarOpen &&
        !(e.target as Element).closest(`.${styles.sidebar}`)
      ) {
        setSidebarOpen(false);
      }
    };

    if (sidebarOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [sidebarOpen, isMobile]);

  return (
    <div className={styles.layout}>
      {/* Mobile Header */}
      {isMobile && (
        <header className={styles.mobileHeader}>
          <div className={styles.mobileHeaderContent}>
            <div className={styles.mobileLogo}>
              <Heart size={24} fill="var(--primary)" />
              <span className={styles.mobileLogoText}>AI Girlfriend</span>
            </div>
          </div>

          <div className={styles.mobileHeaderActions}>
            <div className={styles.mobileAvatarPlaceholder}>
              {userData?.name?.charAt(0).toUpperCase() || "U"}
            </div>
          </div>
        </header>
      )}

      {/* Sidebar Overlay for Mobile */}
      {isMobile && sidebarOpen && (
        <div className={styles.overlay} onClick={closeSidebar} />
      )}

      {/* Desktop Sidebar / Mobile Slide-out Menu */}
      <aside
        className={`${styles.sidebar} ${
          sidebarOpen || !isMobile ? styles.open : ""
        }`}>
        <div className={styles.sidebarContent}>
          <div className={styles.logo}>
            <Heart size={32} fill="white" />
            <h1>AI Girlfriend</h1>
            {isMobile && (
              <button
                className={styles.closeSidebar}
                onClick={closeSidebar}
                aria-label="Close menu">
                <X size={24} />
              </button>
            )}
          </div>

          <nav className={styles.nav}>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.active : ""}`
                  }
                  onClick={closeSidebar}>
                  <Icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop User Info */}
          {!isMobile && (
            <div className={styles.sidebarUserInfo}>
              <div className={styles.sidebarAvatarPlaceholder}>
                {userData?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className={styles.sidebarUserDetails}>
                <span className={styles.sidebarUserName}>
                  {userData?.name || "User"}
                </span>
                <span className={styles.sidebarUserEmail}>
                  {userData?.phone_number || "No phone"}
                </span>
                {userData?.referral_code && (
                  <div className={styles.referralCode}>
                    <span className={styles.referralLabel}>Referral:</span>
                    <code className={styles.referralValue}>
                      {userData.referral_code}
                    </code>
                    <button
                      className={styles.copyBtn}
                      onClick={handleCopyReferral}
                      aria-label="Copy referral code"
                      title="Copy referral code">
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Desktop Header */}
        {!isMobile && (
          <header className={styles.header}>
            <h2 className={styles.headerTitle}>{getPageTitle()}</h2>
            <div className={styles.headerActions}>
              <button
                className={styles.notificationBtn}
                aria-label="Notifications">
                <Bell size={20} />
              </button>
              <div className={styles.userInfo}>
                <div className={styles.avatarPlaceholder}>
                  {userData?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <span className={styles.userName}>
                  {userData?.name || "User"}
                </span>
              </div>
            </div>
          </header>
        )}

        <div className={styles.content}>{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <nav className={styles.bottomNav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`${styles.bottomNavItem} ${
                  isActive ? styles.bottomNavActive : ""
                }`}>
                <Icon size={24} />
                <span className={styles.bottomNavLabel}>{item.shortLabel}</span>
              </NavLink>
            );
          })}
        </nav>
      )}
    </div>
  );
};

export default Layout;
