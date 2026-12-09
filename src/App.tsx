import { useEffect, useState } from 'react';
import { CustomBakeryCursor } from './components/CustomBakeryCursor';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { DefinitionAndCraft } from './components/DefinitionAndCraft';
import { FlavorWallSection } from './components/FlavorWallSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { TopasCurtain } from './components/TopasCurtain';
import { ValuesAndSchedule } from './components/ValuesAndSchedule';
import { BAKERY_PRODUCTS, BakeryProduct, WeightOption } from './data/products';
import {
  BagItem,
  ConfirmedOrder,
  addItemToBag,
  updateBagItemQuantity,
} from './utils/orderMath';

const BAG_STORAGE_KEY = 'rj19_bakes_bag_v1';
const ORDER_STORAGE_KEY = 'rj19_bakes_last_order_v1';

export default function App() {
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const raw = localStorage.getItem(BAG_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(() => {
    try {
      const raw = localStorage.getItem(ORDER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ConfirmedOrder) : null;
    } catch {
      return null;
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<BakeryProduct | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      if (confirmedOrder) {
        localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(confirmedOrder));
      } else {
        localStorage.removeItem(ORDER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [confirmedOrder]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (
    product: BakeryProduct,
    weight: WeightOption,
    inscription: string,
    quantity: number
  ) => {
    setConfirmedOrder(null);
    setBag((prev) => addItemToBag(prev, product, weight, inscription, quantity));
    setIsBagOpen(true);
  };

  const handleQuickAdd = (product: BakeryProduct) => {
    setConfirmedOrder(null);
    setBag((prev) =>
      addItemToBag(prev, product, product.defaultWeight, '', 1)
    );
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1600);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBag((prev) => updateBagItemQuantity(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSelectCakeById = (productId: string) => {
    const found = BAKERY_PRODUCTS.find((p) => p.id === productId);
    if (found) setSelectedProduct(found);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#EDEAE0] text-[#60150D]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <CustomBakeryCursor />
      <TopasCurtain />

      <Header bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <HeroSection
          products={BAKERY_PRODUCTS}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onOrderSignature={() => setSelectedProduct(BAKERY_PRODUCTS[1])}
        />

        <DefinitionAndCraft onSelectCakeById={handleSelectCakeById} />

        <ProductCatalog
          products={BAKERY_PRODUCTS}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleQuickAdd}
          recentlyAddedId={recentlyAddedId}
        />

        <FlavorWallSection
          products={BAKERY_PRODUCTS}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        <CustomerReviewsSection />

        <ValuesAndSchedule onOpenBag={() => setIsBagOpen(true)} />
      </main>

      <Footer onOpenBag={() => setIsBagOpen(true)} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <OrderBagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        bag={bag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBag([])}
        confirmedOrder={confirmedOrder}
        onConfirmOrder={(order) => setConfirmedOrder(order)}
        onResetConfirmedOrder={() => setConfirmedOrder(null)}
      />
    </div>
  );
}
