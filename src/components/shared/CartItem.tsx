import React, { memo } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "../../types/Types";
import { formatCurrency } from "../../helpers/WhatsAppHelper";

interface CartItemProps {
  item: CartItemType;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

function CartItemComponent({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex gap-3 rounded-2xl border border-[#e3e2e2]/50 bg-white p-3 shadow-sm">
      <div className="min-w-0 flex-grow">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-headline text-sm font-bold text-[#1b1c1c]">{item.name}</h4>
            <p className="mt-0.5 text-[11px] font-semibold text-[#8e7164]">
              Unit Price: {formatCurrency(item.price)}
            </p>
            <p className="text-[11px] font-semibold text-[#a04100]">
              Subtotal: {formatCurrency(item.price * item.quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="rounded-full p-1 text-[#8e7164] transition hover:bg-[#f5f3f3] hover:text-[#a04100]"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecrease(item.id)}
            className="rounded-full border border-[#e3e2e2] p-1 text-[#a04100] transition hover:bg-[#f5f3f3]"
            aria-label={`Decrease ${item.name}`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-6 text-center text-sm font-bold text-[#1b1c1c]">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onIncrease(item.id)}
            className="rounded-full border border-[#e3e2e2] p-1 text-[#a04100] transition hover:bg-[#f5f3f3]"
            aria-label={`Increase ${item.name}`}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const CartItem = memo(CartItemComponent);

export default CartItem;

