"use server";

import { validateFormData, prepareWhatsAppMessage } from "./utils";
import { FormData, ActionResult } from "./types";
import { buildWhatsAppUrl, createOrderId } from "./order";
import { PRODUCT_PRICE } from "./constants";

const MOCK_STOCK = 50;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const requestLog = new Map<string, RateLimitEntry>();

function cleanupOldEntries(): void {
  const now = Date.now();
  for (const [key, entry] of requestLog.entries()) {
    if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
      requestLog.delete(key);
    }
  }
}

function checkRateLimit(clientId: string): boolean {
  cleanupOldEntries();
  const now = Date.now();
  const entry = requestLog.get(clientId);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    requestLog.set(clientId, { count: 1, windowStart: now });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count++;
  return true;
}

export const submitOrder = async (
  formData: FormData,
): Promise<ActionResult> => {
  const clientId = formData.phone || "anonymous";
  if (!checkRateLimit(clientId)) {
    return {
      success: false,
      errors: {
        submit: "تم تجاوز الحد المسموح للطلبات، يرجى المحاولة بعد قليل.",
      },
    };
  }

  // --- SECURITY LAYER 2: VALIDATION ON BACKEND ---
  const { isValid, errors } = validateFormData(formData);
  if (!isValid) {
    return { success: false, errors };
  }

  // --- SECURITY LAYER 3: PRICE CHECK ---
  const authenticPrice = formData.quantity * PRODUCT_PRICE;
  // نصلح السعر تلقائياً بدل الرفض
  const finalFormData = { ...formData, totalPrice: authenticPrice };

  if (formData.quantity > MOCK_STOCK) {
    return {
      success: false,
      errors: { submit: `عذراً، نفذت الكمية. المتاح حالياً ${MOCK_STOCK} فقط.` },
    };
  }

  try {
    const orderNumber = createOrderId();

    if (process.env.NODE_ENV === "development") {
      console.log("--- Order Processed ---");
      console.log(`Order: ${orderNumber} | Qty: ${finalFormData.quantity} | Price: ${authenticPrice}`);
    }

    const finalMessage = prepareWhatsAppMessage(finalFormData);
    const adminWhatsApp = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || "201035253389";
    const whatsappUrl = buildWhatsAppUrl(adminWhatsApp, finalMessage);

    return {
      success: true,
      whatsappUrl,
      orderId: orderNumber,
      message: "تم إعداد طلبك. جاري التحويل لواتساب لإرساله...",
    };
  } catch (error) {
    console.error("Order processing error:", error);
    return {
      success: false,
      errors: { submit: "حدث خطأ تقني، يرجى المحاولة لاحقاً." },
    };
  }
};
