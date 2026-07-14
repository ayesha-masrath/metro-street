 import React, { useMemo, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl, formatCurrency } from "../../helpers/WhatsAppHelper";
import { generateNextOrderId } from "../../helpers/OrderHelper";
import CartItem from "./CartItem";


interface CartDrawerProps {
  ownerNumber: string;
  onDoneToStreet: () => void;
}

async function copyTextToClipboard(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy copy path.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

export default function CartDrawer({ ownerNumber, onDoneToStreet }: CartDrawerProps) {
  const {
    cartItems,
    cartCount,
    subtotal,
    isCartOpen,
    closeCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    specialInstructions,
    setSpecialInstructions,
  } = useCart();

  const [copyMessage, setCopyMessage] = useState<string>("");
  const [orderMessage, setOrderMessage] = useState<string>("");

  const [customerName, setCustomerName] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [customerNameError, setCustomerNameError] = useState<string>("");

  const [successModalOpen, setSuccessModalOpen] = useState<boolean>(false);
  const [placedOrderId, setPlacedOrderId] = useState<string>("");
  const [placedOrderName, setPlacedOrderName] = useState<string>("");
  const [placedOrderTotal, setPlacedOrderTotal] = useState<number>(0);



  const canPlaceOrder = useMemo(() => cartItems.length > 0, [cartItems.length]);

  if (!isCartOpen) {
    return null;
  }

  const resetOrderUI = () => {
    setCopyMessage("");
    setOrderMessage("");
    setCustomerNameError("");
    setSuccessModalOpen(false);
    setPlacedOrderId("");
    setPlacedOrderName("");
    setPlacedOrderTotal(0);
  };

  const handleOrderOnWhatsApp = async () => {
    const name = customerName.trim();
    if (!name) {
      setCustomerNameError("Please enter your Customer Name to place the order.");
      return;
    }

    if (cartItems.length === 0) return;

    const orderId = generateNextOrderId();

    const message = buildWhatsAppOrderMessage({
      orderId,
      customerName: name,
      mobileNumber,
      cartItems,
    });

    const totalAmount = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

    setOrderMessage(message);
    setPlacedOrderId(orderId);
    setPlacedOrderName(name);
    setPlacedOrderTotal(totalAmount);
    const copied = await copyTextToClipboard(message);
    const whatsappUrl = buildWhatsAppUrl(ownerNumber, message);

    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setCopyMessage(
      copied
        ? `Order successful. WhatsApp details copied for ${ownerNumber}.`
        : `Order successful. WhatsApp details are ready below for ${ownerNumber}.`,
    );

    setSuccessModalOpen(true);
  };

  const handleCopyOrderMessage = async () => {
    if (!orderMessage) return;

    const copied = await copyTextToClipboard(orderMessage);
    setCopyMessage(
      copied
        ? `WhatsApp order details copied for ${ownerNumber}.`
        : `Could not copy automatically. Please select the message below and send it on WhatsApp.`,
    );
  };

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close cart"
        onClick={closeCart}
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fbf9f9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e3e2e2]/60 px-5 py-4">
          <div>
            <h2 className="font-headline text-lg font-extrabold text-[#a04100]">Your Cart</h2>
            <p className="text-xs font-semibold text-[#8e7164]">Customer-based ordering</p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-[#8e7164] transition hover:bg-[#f5f3f3]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#e3e2e2] bg-white px-4 py-8 text-center">
              <p className="font-headline text-sm font-bold text-[#1b1c1c]">Your cart is empty</p>
              <p className="mt-1 text-xs font-medium text-[#8e7164]">
                Add items from any shop to start your order.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>
          )}

          <div className="mt-5 space-y-3">
            <div className="rounded-2xl border border-[#e3e2e2]/50 bg-white p-4 shadow-sm">
              <label htmlFor="customer-name" className="font-headline text-sm font-bold text-[#1b1c1c]">
                Customer Name <span className="text-[#ff6b00]">*</span>
              </label>
              <input
                id="customer-name"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (customerNameError) setCustomerNameError("");
                }}
                placeholder="Enter your name"
                className={`mt-3 w-full rounded-xl border bg-[#fbf9f9] px-3 py-2 text-sm text-[#1b1c1c] outline-none transition placeholder:text-[#8e7164]/70 focus:border-[#ff6b00] ${
                  customerNameError ? "border-rose-400" : "border-[#e3e2e2]"
                }`}
              />
              {customerNameError ? (
                <div className="mt-2 text-xs font-bold text-rose-600">{customerNameError}</div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-[#e3e2e2]/50 bg-white p-4 shadow-sm">
              <label htmlFor="mobile-number" className="font-headline text-sm font-bold text-[#1b1c1c]">
                Mobile Number (Optional)
              </label>
              <input
                id="mobile-number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="e.g. 9876543210"
                className="mt-3 w-full rounded-xl border border-[#e3e2e2] bg-[#fbf9f9] px-3 py-2 text-sm text-[#1b1c1c] outline-none transition placeholder:text-[#8e7164]/70 focus:border-[#ff6b00]"
              />
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#e3e2e2]/50 bg-white p-4 shadow-sm">
            <label
              htmlFor="special-instructions"
              className="font-headline text-sm font-bold text-[#1b1c1c]"
            >
              Special Instructions
            </label>
            <textarea
              id="special-instructions"
              value={specialInstructions}
              onChange={(event) => setSpecialInstructions(event.target.value)}
              placeholder={`Less Sugar\nExtra Spicy\nNo Onion`}
              className="mt-3 min-h-28 w-full rounded-xl border border-[#e3e2e2] bg-[#fbf9f9] px-3 py-2 text-sm text-[#1b1c1c] outline-none transition placeholder:text-[#8e7164]/70 focus:border-[#ff6b00]"
            />
          </div>

          {copyMessage && (
            <div className="mt-4 rounded-2xl border border-[#e3e2e2]/50 bg-white p-4 text-xs font-semibold text-[#5a4136] shadow-sm whitespace-pre-wrap">
              {copyMessage}
            </div>
          )}

          {orderMessage && (
            <div className="mt-4 rounded-2xl border border-[#ff6b00]/15 bg-[#fff7ef] p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-headline text-sm font-bold text-[#1b1c1c]">Order ready for WhatsApp</p>
                  <p className="text-[11px] font-semibold text-[#8e7164]">
                    Copy this message and send it to {ownerNumber}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyOrderMessage}
                  className="rounded-full bg-[#ff6b00] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white transition hover:opacity-95"
                >
                  Copy Message
                </button>
              </div>
              <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-white p-3 text-[11px] leading-5 text-[#5a4136]">
                {orderMessage}
              </pre>
            </div>
          )}

          {successModalOpen ? (
            <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4">
              <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0A0A0A] p-5 md:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-2xl">✅</div>
                    <h3 className="mt-2 font-headline text-lg font-extrabold text-white">
                      Order Placed Successfully
                    </h3>
                    <div className="mt-3 space-y-2 text-sm font-semibold text-[#E5E5E5]">
                      <div>
                        <span className="text-[#8e7164]">Order ID:</span>{" "}
                        <span className="text-white">{placedOrderId}</span>
                      </div>

                    </div>

                    <p className="mt-4 text-xs font-bold text-[#8e7164]">
                      Please save this Order ID for reference.
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() => setSuccessModalOpen(false)}
                    className="rounded-full border border-white/15 bg-white/5 p-2 text-xs font-extrabold text-white hover:bg-white/10"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setCustomerName("");
                      setMobileNumber("");
                      setCustomerNameError("");
                      resetOrderUI();
                      closeCart();
                      onDoneToStreet();
                    }}
                    className="flex-1 rounded-xl bg-[#ff6b00] px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-95"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="border-t border-[#e3e2e2]/60 bg-white px-5 py-4">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between text-[#5a4136]">
              <span>Subtotal</span>
              <span className="font-bold">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-[#5a4136]">
              <span>Total Items</span>
              <span className="font-bold">{cartCount}</span>
            </div>
            <div className="flex items-center justify-between font-headline text-base font-extrabold text-[#a04100]">
              <span>Grand Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => {
                clearCart();
                setCopyMessage("");
                setOrderMessage("");
                setCustomerName("");
                setMobileNumber("");
                setCustomerNameError("");
                resetOrderUI();
              }}
              className="flex-1 rounded-xl border border-[#e3e2e2] px-4 py-3 text-sm font-bold text-[#5a4136] transition hover:bg-[#f5f3f3]"
            >
              Clear Cart
            </button>
            <button
              type="button"
              onClick={handleOrderOnWhatsApp}
              disabled={!canPlaceOrder}
              className="flex-[1.3] rounded-xl bg-[#ff6b00] px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

