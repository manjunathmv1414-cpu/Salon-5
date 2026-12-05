import React, { useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { BagItem } from '../types';
import { formatINR } from '../data/salonData';
import { EditorialImage } from './EditorialImage';

interface ShoppingBagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearBag: () => void;
}

export const ShoppingBagDrawer: React.FC<ShoppingBagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}) => {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'courier'>('pickup');
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = deliveryMethod === 'courier' && subtotal > 0 && subtotal < 3500 ? 150 : 0;
  const total = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || guestPhone.trim().length < 10) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const ref = `AAR-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    onClearBag();
  };

  const resetAndClose = () => {
    setOrderRef(null);
    setCheckoutMode(false);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#241713]/55 backdrop-blur-[2px]">
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FFF8EF] text-[#241713] shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Beauty Essentials Bag"
      >
        <div className="flex items-center justify-between border-b border-[#241713]/10 px-6 py-5">
          <div>
            <h2 className="font-editorial text-2xl text-[#241713]">Your Beauty Bag</h2>
            <p className="mt-0.5 text-[12.5px] text-[#39251F]/70">
              Complimentary Bandra studio pick-up · Mumbai courier free above ₹3,500
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="flex h-10 w-10 items-center justify-center text-[#241713] hover:text-[#FF2908]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderRef ? (
            <div className="py-10 text-center space-y-5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#241713] text-[#FFCC00]">
                <Check className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <p className="text-[12px] font-medium text-[#FF2908] tabular-nums">
                  Reservation {orderRef} Confirmed
                </p>
                <h3 className="font-editorial text-2xl text-[#241713]">
                  Your Essentials Are Reserved
                </h3>
                <p className="mx-auto max-w-xs text-[14px] leading-relaxed text-[#39251F]/80">
                  Thank you, {guestName}. Our studio desk will message you on {guestPhone} shortly to confirm{' '}
                  {deliveryMethod === 'pickup'
                    ? 'your Bandra studio collection time.'
                    : 'same-day Mumbai courier dispatch & UPI / Cash on Delivery.'}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="bg-[#241713] px-6 py-3 text-[13px] font-semibold text-[#FFF8EF] hover:bg-[#39251F]"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-editorial text-2xl text-[#241713]">Your bag is currently empty</p>
              <p className="mx-auto max-w-xs text-[14px] leading-relaxed text-[#39251F]/75">
                Explore our small-batch saffron skincare, moringa hair serums, and salon grooming essentials.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 inline-flex border border-[#241713] px-6 py-2.5 text-[13px] font-semibold text-[#241713] hover:bg-[#241713] hover:text-[#FFF8EF] transition-colors"
              >
                Return to Salon
              </button>
            </div>
          ) : checkoutMode ? (
            <form id="bag-checkout-form" onSubmit={handleConfirmOrder} className="space-y-5">
              <div className="space-y-2 border-b border-[#241713]/10 pb-4">
                <p className="text-[13px] font-semibold text-[#241713]">Fulfilment Option</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`border px-3 py-3 text-left text-[13px] transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#241713] bg-[#241713] text-[#FFF8EF]'
                        : 'border-[#241713]/20 bg-white text-[#241713]'
                    }`}
                  >
                    <span className="block font-semibold">Studio Pick-Up</span>
                    <span className="mt-0.5 block text-[11.5px] opacity-80">Bandra West · Free</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    className={`border px-3 py-3 text-left text-[13px] transition-colors ${
                      deliveryMethod === 'courier'
                        ? 'border-[#241713] bg-[#241713] text-[#FFF8EF]'
                        : 'border-[#241713]/20 bg-white text-[#241713]'
                    }`}
                  >
                    <span className="block font-semibold">Mumbai Courier</span>
                    <span className="mt-0.5 block text-[11.5px] opacity-80">
                      {subtotal >= 3500 ? 'Complimentary' : '₹150 · UPI / COD'}
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="bag-name" className="block text-[13px] font-medium text-[#241713]">
                  Full Name
                </label>
                <input
                  id="bag-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="mt-1.5 w-full border border-[#241713]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#241713] focus:border-[#FF2908] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bag-phone" className="block text-[13px] font-medium text-[#241713]">
                  Mobile Number (WhatsApp)
                </label>
                <input
                  id="bag-phone"
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="mt-1.5 w-full border border-[#241713]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#241713] focus:border-[#FF2908] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-[13px] font-medium text-[#FF2908]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={() => setCheckoutMode(false)}
                className="text-[13px] text-[#39251F]/80 underline underline-offset-4 hover:text-[#241713]"
              >
                Edit items in bag
              </button>
            </form>
          ) : (
            <ul className="divide-y divide-[#241713]/10">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#F3E7D6]">
                    <EditorialImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] text-[#39251F]/65">
                          {product.category} · {product.volume}
                        </p>
                        <h3 className="mt-0.5 text-[14px] font-semibold leading-snug text-[#241713]">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#A99A8C] hover:text-[#FF2908]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#241713]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#241713] hover:bg-[#F3E7D6]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums w-8 text-center text-[13px] font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#241713] hover:bg-[#F3E7D6]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="tabular-nums text-[14.5px] font-semibold text-[#241713]">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!orderRef && items.length > 0 && (
          <div className="border-t border-[#241713]/10 bg-[#F3E7D6]/50 px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-[14px]">
              <div className="flex justify-between text-[#39251F]/80">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {checkoutMode && (
                <div className="flex justify-between text-[#39251F]/80">
                  <span>{deliveryMethod === 'pickup' ? 'Studio Pick-Up' : 'Mumbai Courier'}</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#241713]/10 pt-2 text-[16px] font-semibold text-[#241713]">
                <span>Total (INR)</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            {checkoutMode ? (
              <button
                type="submit"
                form="bag-checkout-form"
                className="w-full bg-[#FF2908] py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E02205]"
              >
                Confirm Reservation · {formatINR(total)}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutMode(true)}
                className="w-full bg-[#241713] py-3.5 text-[14px] font-semibold text-[#FFF8EF] transition-colors hover:bg-[#39251F]"
              >
                Proceed to Reservation
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
