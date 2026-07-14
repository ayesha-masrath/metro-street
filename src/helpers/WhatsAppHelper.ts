import { CartItem } from "../types/Types";

export const DEFAULT_WHATSAPP_NUMBER = "7989042522";

const RUPEE = "";

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function formatCurrency(value: number): string {
  return `${RUPEE}${value}`;
}

export function buildWhatsAppOrderMessage(args: {
  orderId: string;
  customerName: string;
  mobileNumber?: string;
  cartItems: CartItem[];
}): string {
  const { orderId, customerName, mobileNumber, cartItems } = args;

  const grandTotal = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const itemLines = cartItems.flatMap((item) => [
    `• ${item.name} ×${item.quantity}`,
    "",
  ]);

  const mobileLine = mobileNumber?.trim() ? `Mobile Number: ${mobileNumber.trim()}` : "Mobile Number: —";

  return [
    `Order ID: ${orderId}`,
    `Customer Name: ${customerName}`,
    mobileLine,
    "",
    "Items:",
    "",
    ...itemLines,
    `Total: ${formatCurrency(grandTotal)}`,
  ].join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${sanitizePhoneNumber(phone)}?text=${encodeURIComponent(message)}`;
}

