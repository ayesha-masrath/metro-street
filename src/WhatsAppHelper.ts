import { CartItem } from "./Types";

export const DEFAULT_WHATSAPP_NUMBER = "7981678436";

const RUPEE = "₹";

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function formatCurrency(value: number): string {
  return `${RUPEE}${value}`;
}

export function buildWhatsAppOrderMessage(args: {
  cartItems: CartItem[];
  detectedTable: string;
  specialInstructions: string;
}): string {
  const { cartItems, detectedTable, specialInstructions } = args;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const itemLines = cartItems.flatMap((item) => [
    `${item.quantity} x ${item.name}`,
    `${formatCurrency(item.quantity * item.price)}`,
    "",
  ]);

  const instructionText = specialInstructions.trim() || "None";

  return [
    "Metro Street Order",
    "",
    `Table: ${detectedTable}`,
    "",
    "Items",
    "",
    ...itemLines,
    "----------------------",
    "",
    `Total Items: ${totalItems}`,
    "",
    `Grand Total: ${formatCurrency(grandTotal)}`,
    "",
    "Special Instructions:",
    "",
    instructionText,
    "",
    "Please confirm my order.",
  ].join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${sanitizePhoneNumber(phone)}?text=${encodeURIComponent(message)}`;
}


