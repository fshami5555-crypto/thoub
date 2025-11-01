import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from './contexts/AppContext';
import type { Page } from './components/BottomNav';
import type { Product } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AdminPage } from './pages/AdminPage';
import { ProductManagementPage } from './pages/admin/ProductManagementPage';
import { BannerManagementPage } from './pages/admin/BannerManagementPage';
import { UserManagementPage } from './pages/admin/UserManagementPage';
import { BackgroundManagementPage } from './pages/admin/BackgroundManagementPage';
import { InvoicingPage } from './pages/admin/InvoicingPage';
import { PromoModal } from './components/PromoModal';
import { CouponNotification } from './components/CouponNotification';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { InvoiceHistoryPage } from './pages/admin/InvoiceHistoryPage';
import { CategoryManagementPage } from './pages/admin/CategoryManagementPage';
import { CustomerHistoryPage } from './pages/admin/CustomerHistoryPage';

export type AdminSubPage = 'product' | 'banner' | 'user' | 'background' | 'invoicing' | 'invoiceHistory' | 'category' | 'customerHistory';

function App() {
  const { user, isAdmin, hasCoupon, setHasCoupon } = useContext(AppContext);
  const [activePage, setActivePage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adminSubPage, setAdminSubPage] = useState<AdminSubPage | null>(null);
  
  const [showPromo, setShowPromo] = useState(false);
  const [showCouponNotification, setShowCouponNotification] = useState(false);

  useEffect(() => {
    // Show promo modal only once if user is not logged in and hasn't dismissed it
    const promoDismissed = sessionStorage.getItem('promoDismissed');
    if (!user && !promoDismissed) {
      setShowPromo(true);
    }
  }, [user]);
  
  useEffect(() => {
    if (hasCoupon) {
      setShowCouponNotification(true);
      const timer = setTimeout(() => {
        setShowCouponNotification(false);
        setHasCoupon(false); // Reset coupon state after showing notification
      }, 3000); // Show for 3 seconds
      return () => clearTimeout(timer);
    }
  }, [hasCoupon, setHasCoupon]);

  const handleNavigate = (page: Page) => {
    setActivePage(page);
    setSelectedProduct(null);
    setAdminSubPage(null);
  };
  
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleBack = () => {
    setSelectedProduct(null);
    setAdminSubPage(null);
  };
  
  const handleAdminNavigate = (page: AdminSubPage) => {
    setAdminSubPage(page);
  }
  
  const handleClosePromo = () => {
      setShowPromo(false);
      sessionStorage.setItem('promoDismissed', 'true');
  };
  
  const handlePromoClick = () => {
      handleClosePromo();
      // Login page serves as registration. No separate navigation needed.
  };

  if (!user) {
    return (
        <>
            <LoginPage />
            {showPromo && <PromoModal onClose={handleClosePromo} onImageClick={handlePromoClick}/>}
        </>
    );
  }
  
  const renderContent = () => {
    if (selectedProduct) {
      return <ProductDetailPage product={selectedProduct} onBack={handleBack} />;
    }
    
    if (activePage === 'admin' && adminSubPage) {
        switch(adminSubPage) {
            case 'product': return <ProductManagementPage />;
            case 'banner': return <BannerManagementPage />;
            case 'user': return <UserManagementPage />;
            case 'background': return <BackgroundManagementPage />;
            case 'invoicing': return <InvoicingPage />;
            case 'invoiceHistory': return <InvoiceHistoryPage />;
            case 'category': return <CategoryManagementPage />;
            case 'customerHistory': return <CustomerHistoryPage />;
            default: return <AdminPage onNavigate={handleAdminNavigate} />;
        }
    }

    switch (activePage) {
      case 'home':
        return <HomePage onProductClick={handleProductClick} />;
      case 'categories':
        return <CategoriesPage onProductClick={handleProductClick} />;
      case 'favorites':
        return <FavoritesPage onProductClick={handleProductClick} />;
      case 'profile':
        return <ProfilePage />;
      case 'admin':
        return <AdminPage onNavigate={handleAdminNavigate} />;
      default:
        return <HomePage onProductClick={handleProductClick} />;
    }
  };
  
  const showBackButton = selectedProduct !== null || (activePage === 'admin' && adminSubPage !== null);

  return (
    <div className="bg-[#eee7dd] min-h-screen font-sans">
      <Header showBackButton={showBackButton} onBack={handleBack}/>
      <main className="pb-24">
        {renderContent()}
      </main>
      <BottomNav activePage={activePage} onNavigate={handleNavigate} isAdmin={isAdmin} />
      {showCouponNotification && <CouponNotification />}
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
