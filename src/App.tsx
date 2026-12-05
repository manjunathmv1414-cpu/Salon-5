import { useState } from 'react';
import { BagItem, BeautyProduct, PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { HeroCover } from './components/home/HeroCover';
import { BrandEditorial } from './components/home/BrandEditorial';
import { ServiceDiscovery } from './components/home/ServiceDiscovery';
import { HairStudioFeature } from './components/home/HairStudioFeature';
import { BridalStudioFeature } from './components/home/BridalStudioFeature';
import { SpaEscapeFeature } from './components/home/SpaEscapeFeature';
import { NailsAndGlowSection } from './components/home/NailsAndGlowSection';
import { EssentialsAndGallerySection } from './components/home/EssentialsAndGallerySection';
import { JournalOffersBookingSection } from './components/home/JournalOffersBookingSection';
import { InnerPages } from './components/InnerPages';

export default function App() {
  const [route, setRoute] = useState<PageRoute>({ page: 'home' });
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (product: BeautyProduct) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateBagQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveFromBag = (productId: string) => {
    setBagItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EF] text-[#241713]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' ? (
          <>
            <HeroCover onNavigate={navigate} />
            <BrandEditorial onNavigate={navigate} />
            <ServiceDiscovery onNavigate={navigate} />
            <HairStudioFeature onNavigate={navigate} />
            <BridalStudioFeature onNavigate={navigate} />
            <SpaEscapeFeature onNavigate={navigate} />
            <NailsAndGlowSection onNavigate={navigate} />
            <EssentialsAndGallerySection
              onNavigate={navigate}
              onAddToBag={handleAddToBag}
            />
            <JournalOffersBookingSection onNavigate={navigate} />
          </>
        ) : (
          <InnerPages
            route={route}
            onNavigate={navigate}
            onAddToBag={handleAddToBag}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ShoppingBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateBagQty}
        onRemove={handleRemoveFromBag}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
