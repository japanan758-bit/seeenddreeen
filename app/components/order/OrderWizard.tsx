"use client";

import { useState, useRef } from "react";
import { Check, ArrowRight, ArrowLeft, Upload, FileCheck, AlertCircle } from "lucide-react";
import { QuantitySelector } from "../QuantitySelector";
import { Spinner } from "../Spinner";
import { submitOrder } from "@/lib/actions";
import { calculateTotalPrice, validateFormData, uploadImageToCloudinary } from "@/lib/utils";
import { PRODUCT_PRICE } from "@/lib/constants";
import { FormData } from "@/lib/types";
import { egyptLocations, governorates } from "@/lib/egypt-locations";

const STEP_LABELS = ["الكمية", "الشحن", "الدفع"];

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
      <AlertCircle className="w-3 h-3 shrink-0" />
      {msg}
    </p>
  );
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-stone-600 mb-1.5">
      {children}{required && <span className="text-rose-400 mr-0.5">*</span>}
    </label>
  );
}

function Input({ error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all
        ${error ? "border-red-300 bg-red-50 focus:border-red-400" : "border-stone-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100"}`}
    />
  );
}

function Select({ error, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { error?: string }) {
  return (
    <select
      {...props}
      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all bg-white
        ${error ? "border-red-300 bg-red-50" : "border-stone-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100"}
        disabled:bg-stone-50 disabled:cursor-not-allowed`}
    >
      {children}
    </select>
  );
}

export function OrderWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "", phone: "", email: "", governorate: "", city: "",
    area: "", street: "", building: "", landmark: "",
    paymentMethod: "", paymentProof: null,
    transferNumber: "", transferName: "",
    quantity: 1, totalPrice: PRODUCT_PRICE, orderNotes: "",
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (field: keyof FormData, value: string) => {
    setFormData(prev => {
      const next = { ...prev, [field]: value };
      if (field === "governorate") next.city = "";
      return next;
    });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleQty = (quantity: number) =>
    setFormData(prev => ({ ...prev, quantity, totalPrice: calculateTotalPrice(quantity) }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      setFormData(prev => ({ ...prev, paymentProof: url }));
      setErrors(prev => ({ ...prev, paymentProof: "" }));
    } catch {
      setErrors(prev => ({ ...prev, paymentProof: "فشل رفع الصورة، حاولي مرة أخرى." }));
    } finally {
      setUploading(false);
    }
  };

  const next = async () => {
    if (step === 1) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (step === 2) {
      const { errors: errs } = validateFormData(formData);
      const s2Fields = ["name", "phone", "email", "governorate", "city", "area", "street", "building"];
      const s2Errs = Object.fromEntries(s2Fields.filter(f => errs[f]).map(f => [f, errs[f]]));
      if (Object.keys(s2Errs).length) { setErrors(s2Errs); return; }
      setErrors({});
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!formData.paymentMethod) { setErrors({ paymentMethod: "يرجى اختيار طريقة الدفع" }); return; }
    const { errors: errs } = validateFormData(formData);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setErrors({});
    try {
      const result = await submitOrder(formData);
      if (result.success && result.whatsappUrl) {
        setOrderSuccess(true);
        setWhatsappUrl(result.whatsappUrl);
        window.open(result.whatsappUrl, "_blank");
      } else {
        setErrors(result.errors || { submit: "حدث خطأ، حاولي مرة أخرى." });
      }
    } catch {
      setErrors({ submit: "حدث خطأ غير متوقع، حاولي مرة أخرى." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-14 md:py-20 bg-stone-50" id="order" aria-labelledby="order-heading">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 id="order-heading" className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            اطلبي الآن
          </h2>
          <p className="text-stone-400 text-sm">أكملي البيانات وسيصلك الطلب على واتساب</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10 max-w-xs mx-auto">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <div key={i} className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? "bg-emerald-500 text-white" : active ? "bg-rose-500 text-white" : "bg-stone-200 text-stone-400"
                    }`}>
                    {done ? <Check className="w-4 h-4" /> : n}
                  </div>
                  <span className={`text-[10px] font-medium ${active ? "text-rose-500" : done ? "text-emerald-500" : "text-stone-400"}`}>
                    {label}
                  </span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <div className={`w-8 h-px mb-4 ${step > n ? "bg-emerald-300" : "bg-stone-200"}`} />
                )}
              </div>
            );
          })}
        </div>

        <div className="max-w-lg mx-auto">

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                <h3 className="font-bold text-stone-800 mb-5">سيروم الجمال الطبيعي</h3>
                <QuantitySelector onQuantityChange={handleQty} />
                <div className="flex items-center justify-between mt-6 pt-5 border-t border-stone-100">
                  <div>
                    <p className="text-xs text-stone-400">السعر الأصلي</p>
                    <p className="text-sm text-stone-400 line-through">460 ج.م</p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-stone-400">بعد الخصم</p>
                    <p className="text-2xl font-bold text-rose-500">{formData.totalPrice} ج.م</p>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">🛡️</span>
                <div>
                  <p className="font-semibold text-emerald-800 text-sm">ضمان استرداد 100%</p>
                  <p className="text-xs text-emerald-600">لو المنتج لم يعجبك نرجعلك فلوسك خلال 14 يوم</p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm space-y-4">
                <h3 className="font-bold text-stone-800 mb-1">بيانات الشحن</h3>

                <div>
                  <Label required>الاسم بالكامل</Label>
                  <Input value={formData.name} onChange={e => set("name", e.target.value)} placeholder="الاسم الثلاثي" error={errors.name} />
                  <FieldError msg={errors.name} />
                </div>

                <div>
                  <Label required>رقم الموبايل</Label>
                  <Input type="tel" dir="ltr" value={formData.phone} onChange={e => set("phone", e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="01xxxxxxxxx" error={errors.phone} />
                  <FieldError msg={errors.phone} />
                </div>

                <div>
                  <Label>البريد الإلكتروني (اختياري)</Label>
                  <Input type="email" dir="ltr" value={formData.email || ""} onChange={e => set("email", e.target.value)} placeholder="example@mail.com" error={errors.email} />
                  <FieldError msg={errors.email} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label required>المحافظة</Label>
                    <Select value={formData.governorate} onChange={e => set("governorate", e.target.value)} error={errors.governorate}>
                      <option value="">اختر...</option>
                      {governorates.map(g => <option key={g} value={g}>{g}</option>)}
                    </Select>
                    <FieldError msg={errors.governorate} />
                  </div>
                  <div>
                    <Label required>المدينة</Label>
                    <Select value={formData.city} onChange={e => set("city", e.target.value)} disabled={!formData.governorate} error={errors.city}>
                      <option value="">اختر...</option>
                      {formData.governorate && egyptLocations[formData.governorate]?.map(c => <option key={c} value={c}>{c}</option>)}
                    </Select>
                    <FieldError msg={errors.city} />
                  </div>
                </div>

                <div>
                  <Label required>المنطقة / الحي</Label>
                  <Input value={formData.area} onChange={e => set("area", e.target.value)} placeholder="مثال: الحي السابع" error={errors.area} />
                  <FieldError msg={errors.area} />
                </div>

                <div>
                  <Label required>الشارع</Label>
                  <Input value={formData.street} onChange={e => set("street", e.target.value)} placeholder="اسم الشارع" error={errors.street} />
                  <FieldError msg={errors.street} />
                </div>

                <div>
                  <Label required>رقم العمارة / المبنى</Label>
                  <Input value={formData.building} onChange={e => set("building", e.target.value)} placeholder="مثال: 45 أو لا يوجد" error={errors.building} />
                  <FieldError msg={errors.building} />
                </div>

                <div>
                  <Label>علامة مميزة (اختياري)</Label>
                  <Input value={formData.landmark} onChange={e => set("landmark", e.target.value)} placeholder="بجوار مكان معروف" />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">🎁</span>
                <p className="text-sm text-amber-700 font-medium">هدية مجانية مع كل طلب!</p>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                <h3 className="font-bold text-stone-800 mb-5">طريقة الدفع</h3>

                <div className="space-y-2 mb-5">
                  {[
                    { id: "vodafone", label: "فودافون كاش", sub: "تحويل للمحفظة مباشرة", emoji: "📱" },
                    { id: "instapay", label: "إنستا باي", sub: "تحويل سريع ومباشر", emoji: "💳" },
                  ].map(m => (
                    <button
                      key={m.id}
                      onClick={() => set("paymentMethod", m.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all text-right ${formData.paymentMethod === m.id
                        ? "border-rose-400 bg-rose-50"
                        : "border-stone-100 hover:border-stone-200"
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{m.emoji}</span>
                        <div>
                          <p className="font-semibold text-stone-800 text-sm">{m.label}</p>
                          <p className="text-xs text-stone-400">{m.sub}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${formData.paymentMethod === m.id ? "border-rose-500 bg-rose-500" : "border-stone-300"
                        }`}>
                        {formData.paymentMethod === m.id && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </button>
                  ))}
                </div>

                <FieldError msg={errors.paymentMethod} />

                {formData.paymentMethod && (
                  <div className="space-y-4 mt-4 animate-fade-in">
                    <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-center">
                      <p className="text-xs text-stone-500 mb-1">حوّلي المبلغ على الرقم:</p>
                      <p className="text-xl font-bold text-stone-800 font-mono tracking-widest" dir="ltr">
                        01159387704
                      </p>
                    </div>

                    <div>
                      <Label required>رقم المحول (اللي حولتي منه)</Label>
                      <Input type="tel" dir="ltr" value={formData.transferNumber} onChange={e => set("transferNumber", e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="01xxxxxxxxx" error={errors.transferNumber} />
                      <FieldError msg={errors.transferNumber} />
                    </div>

                    <div>
                      <Label required>اسم المحول (المسجل بالمحفظة)</Label>
                      <Input value={formData.transferName} onChange={e => set("transferName", e.target.value)} placeholder="الاسم الثلاثي" error={errors.transferName} />
                      <FieldError msg={errors.transferName} />
                    </div>

                    {/* رفع الإيصال */}
                    <div>
                      <Label>صورة إيصال التحويل <span className="text-stone-400 text-xs">(اختياري - أو ابعتيها على واتساب)</span></Label>
                      <input type="file" ref={fileInputRef} onChange={handleUpload} accept="image/*" className="hidden" />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className={`w-full py-4 rounded-xl border-2 border-dashed flex flex-col items-center gap-2 transition-all disabled:opacity-50 ${errors.paymentProof ? "border-red-300 bg-red-50" : formData.paymentProof ? "border-emerald-300 bg-emerald-50" : "border-stone-200 hover:border-rose-300 hover:bg-rose-50"
                          }`}
                      >
                        {uploading ? (
                          <Spinner />
                        ) : formData.paymentProof ? (
                          <>
                            <FileCheck className="w-7 h-7 text-emerald-500" />
                            <span className="text-sm font-semibold text-emerald-600">تم رفع الإيصال ✓</span>
                          </>
                        ) : (
                          <>
                            <Upload className={`w-7 h-7 ${errors.paymentProof ? "text-red-400" : "text-stone-400"}`} />
                            <span className={`text-sm font-medium ${errors.paymentProof ? "text-red-500" : "text-stone-500"}`}>
                              اضغطي لرفع صورة الإيصال
                            </span>
                          </>
                        )}
                      </button>
                      <FieldError msg={errors.paymentProof} />
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <Label>ملاحظات (اختياري)</Label>
                  <textarea
                    value={formData.orderNotes || ""}
                    onChange={e => set("orderNotes", e.target.value)}
                    placeholder="أي تفاصيل خاصة بالتوصيل..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all resize-none h-20 text-sm"
                    maxLength={200}
                  />
                </div>
              </div>

              {/* ملخص */}
              <div className="bg-stone-900 rounded-2xl p-5 text-white flex items-center justify-between">
                <div>
                  <p className="text-stone-400 text-xs mb-0.5">الإجمالي</p>
                  <p className="text-2xl font-bold text-rose-400">{formData.totalPrice} ج.م</p>
                </div>
                <div className="text-left">
                  <p className="text-stone-400 text-xs mb-0.5">الكمية</p>
                  <p className="font-bold">{formData.quantity} × سيروم</p>
                </div>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="mt-6 space-y-3">
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            {orderSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <p className="text-sm font-semibold text-emerald-700">تم إعداد طلبك بنجاح!</p>
                </div>
                <p className="text-xs text-emerald-600 pr-7">
                  لو ما فتحش واتساب تلقائياً، اضغطي الزر أدناه.
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                  >
                    <span>📲</span>
                    <span>افتح واتساب وأرسل الطلب</span>
                  </a>
                )}
              </div>
            )}

            {step > 1 && (
              <button
                onClick={() => setStep(s => s - 1)}
                className="w-full py-3 text-stone-400 text-sm font-medium hover:text-stone-600 transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                العودة
              </button>
            )}

            <button
              onClick={next}
              disabled={loading || (step === 3 && !formData.paymentMethod)}
              className="w-full py-4 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Spinner /> : (
                <>
                  <span>{step === 3 ? "تأكيد الطلب عبر واتساب" : "التالي"}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
