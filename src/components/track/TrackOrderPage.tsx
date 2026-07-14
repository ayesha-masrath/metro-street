import React, { useEffect, useMemo, useState } from "react";
import { getOrderById, type OrderSnapshot, type OrderStatus, updateOrderStatus } from "../../helpers/OrderHelper";

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pending: "bg-amber-500/15 text-amber-200 border-amber-200/20",
  Preparing: "bg-orange-500/15 text-orange-200 border-orange-200/20",
  Ready: "bg-green-500/15 text-green-200 border-green-200/20",
  Completed: "bg-white/10 text-white border-white/15",
};

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState<string>("");
  const [order, setOrder] = useState<OrderSnapshot | null>(null);
  const [notFound, setNotFound] = useState(false);

  const normalized = useMemo(() => orderId.trim().toUpperCase(), [orderId]);

  const lookup = () => {
    if (!normalized) {
      setNotFound(false);
      setOrder(null);
      return;
    }
    const found = getOrderById(normalized);
    setOrder(found);
    setNotFound(!found);
  };

  useEffect(() => {
    // optional live refresh while on this page
    const t = window.setInterval(() => {
      if (!normalized) return;
      const found = getOrderById(normalized);
      if (found) {
        setOrder(found);
        setNotFound(false);
      }
    }, 1500);

    return () => window.clearInterval(t);
  }, [normalized]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans">
      <div className="mx-auto w-full max-w-2xl px-4 py-10">
        <div className="mb-6">
          <h1 className="font-headline text-2xl font-extrabold text-white">Track Your Order</h1>
          <p className="text-xs font-semibold text-[#8e7164] mt-1">Enter your Order ID to see live status</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-4 md:p-6">
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#8e7164]" htmlFor="order-id">
              Order ID
            </label>
            <input
              id="order-id"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") lookup();
              }}
              placeholder="e.g. ORD-1001"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-extrabold text-white outline-none focus:border-[#ff6b00]"
            />

            <button
              type="button"
              onClick={lookup}
              className="w-full rounded-xl bg-[#ff6b00] px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-95"
            >
              Track
            </button>

            <button
              type="button"
              onClick={() => {
                window.history.pushState({}, "", "/");
                window.location.reload();
              }}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              Back to Menu
            </button>
          </div>

          <div className="mt-6">
            {!order && !notFound ? (
              <div className="text-center py-8 text-xs text-[#8e7164] font-semibold">
                Save your Order ID and track it here. Status will update automatically.
              </div>
            ) : null}

            {notFound ? (
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-center">
                <div className="font-headline font-extrabold text-white">Order not found</div>
                <div className="text-xs mt-1 text-[#8e7164]">Double-check the Order ID and try again.</div>
              </div>
            ) : null}

            {order ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#121212] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#8e7164]">Order ID</div>
                      <div className="mt-1 font-headline text-base font-extrabold text-white">{order.orderId}</div>
                      <div className="mt-2 text-xs font-semibold text-[#8e7164]">Customer: {order.customerName}</div>
                      {order.mobileNumber ? (
                        <div className="mt-1 text-xs font-semibold text-[#8e7164]">Mobile: {order.mobileNumber}</div>
                      ) : null}
                    </div>
                    <div className={`rounded-xl border px-3 py-2 text-xs font-extrabold ${STATUS_COLORS[order.status]}`}>
                      {order.status}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="text-xs font-bold text-[#8e7164]">Ordered Items</div>
                      <div className="mt-2 space-y-2">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-white truncate">{it.name}</div>
                              <div className="text-[11px] font-semibold text-[#8e7164]">Qty: {it.quantity}</div>
                            </div>
                            <div className="text-xs font-extrabold text-[#a04100]">₹{it.price * it.quantity}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Total Amount</div>
                        <div className="text-xs font-extrabold text-white">₹{order.totalAmount}</div>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Order Time</div>
                        <div className="text-xs font-extrabold text-white">{order.timeLabel}</div>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Order Status</div>
                        <div className="text-xs font-extrabold text-white">{order.status}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="text-xs font-semibold text-[#8e7164]">Please keep this Order ID handy.</div>
                    <div className="text-sm font-extrabold text-white">Please save your Order ID. You'll need it while collecting your order.</div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

