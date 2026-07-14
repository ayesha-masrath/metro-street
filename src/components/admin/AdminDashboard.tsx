import React, { useMemo, useState } from "react";
import { updateOrderStatus, getAllOrders, type OrderStatus } from "../../helpers/OrderHelper";

const STATUSES: OrderStatus[] = ["Pending", "Preparing", "Ready", "Completed"];

export default function AdminDashboard() {
  const [orders, setOrders] = useState(() => getAllOrders());
  const [busy, setBusy] = useState<string | null>(null);

  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [orders]);

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setBusy(orderId);
    try {
      updateOrderStatus({ orderId, status: nextStatus });
      setOrders(getAllOrders());
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans">
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-2xl font-extrabold text-white">Admin Dashboard</h1>
            <p className="text-xs font-semibold text-[#8e7164] mt-1">Update order status and track orders</p>
          </div>
          <button
            type="button"
            onClick={() => {
              window.history.pushState({}, "", "/");
              window.location.reload();
            }}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-extrabold text-white hover:bg-white/10 transition"
          >
            Back to Home
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-4 md:p-6">
          {sortedOrders.length === 0 ? (
            <div className="py-10 text-center">
              <div className="text-sm font-bold text-white">No orders yet</div>
              <div className="text-xs text-[#8e7164] mt-1">Place an order from the customer flow to see it here.</div>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedOrders.map((o) => (
                <div key={o.orderId} className="rounded-2xl border border-white/10 bg-[#121212] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-widest text-[#8e7164]">Order</div>
                      <div className="mt-1 font-headline text-base font-extrabold text-white">{o.orderId}</div>
                      <div className="mt-2 text-sm font-bold text-white">{o.customerName}</div>
                      {o.mobileNumber ? (
                        <div className="mt-1 text-xs font-semibold text-[#8e7164]">Mobile: {o.mobileNumber}</div>
                      ) : (
                        <div className="mt-1 text-xs font-semibold text-[#8e7164]">Mobile: —</div>
                      )}
                    </div>

                    <div className="min-w-[170px]">
                      <div className="text-xs font-bold text-[#8e7164]">Order Status</div>
                      <select
                        value={o.status}
                        disabled={busy === o.orderId}
                        onChange={(e) => handleStatusChange(o.orderId, e.target.value as OrderStatus)}
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-extrabold text-white outline-none"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} className="text-black">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="text-xs font-bold text-[#8e7164]">Ordered Items</div>
                      <div className="mt-2 space-y-2">
                        {o.items.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-white truncate">{it.name}</div>
                              <div className="text-[11px] font-semibold text-[#8e7164]">Qty: {it.quantity}</div>
                            </div>
                            <div className="text-xs font-extrabold text-[#a04100]">
                              ₹{it.price * it.quantity}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Total Amount</div>
                        <div className="text-xs font-extrabold text-white">₹{o.totalAmount}</div>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Order Time</div>
                        <div className="text-xs font-extrabold text-white">{o.timeLabel}</div>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="text-xs font-bold text-[#8e7164]">Status</div>
                        <div className="text-xs font-extrabold text-white">{o.status}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

