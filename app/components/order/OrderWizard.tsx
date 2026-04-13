"use client";

import { useState, useRef } from "react";
import { Check, Upload, FileCheck, AlertCircle, ShoppingCart, MapPin, CreditCard } from "lucide-react";
import { QuantitySelector } from "../QuantitySelector";
import { Spinner } from "../Spinner";
import { submitOrder } from "@/lib/actions";
import { calculateTotalPrice, validateFormData, uploadImageToCloudinary } from "@/lib/utils";
import { PRODUCT_PRICE } from "@/lib/constants";
import { FormData } from "@/lib/types";
import { egyptLocations, governorates } from "@/lib/egypt-locations";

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
    <label className="block text-sm font-semibold text-stone-700 mb-2">
      {children}{required && <span className="text-rose-500 mr-1">*</span>}
    </label>
  );
}

function Input({ error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      className={`w-full px-4 py-3.5 rounded-xl border text-sm outline-none transition-all
        ${error ? "border-red-300 bg-red-50 focus:border-red-400" : "border-stone-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-50"}`}
    />
  );
}

function Select({ error, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { error?: string }) {
  return (
    <select
      {...props}
      className={`w-full px-4 py-3.5 rounded-xl border text-sm outline-none transition-all bg-white
        ${error ? "border-red-300 bg-red-50" : "border-stone-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-50"}
        disabled:bg-stone-50 disabled:cursor-not-allowed`}
    >
      {children}
    </select>
  );
}

export function OrderWizard() {
  const [formData, setFormData] = useState<FormData>({
    name: "", phone: "", governorate: "", city: "",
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

  const set = (field: keyof FormData, value: any) => {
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
    setErrors(prev => ({ ...prev, paymentProof: "" }));
    try {
      const url = await uploadImageToCloudinary(file);
      setFormData(prev => ({ ...prev, paymentProof: url }));
    } catch (err: any) {
      // في حال فشل الرفع، نسمح للمستخدم بالمتابعة ونطلب منه إرسال الصورة مباشرة في الواتساب
      setFormData(prev => ({ ...prev, paymentProof: null }));
      setErrors(prev => ({ ...prev, paymentProof: "✅ لا تقلقي! يمكنك المتابعة وإرسال صورة الإيصال مباشرة في محادثة الواتساب بعد الضغط على تأكيد الطلب" }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    const { isValid, errors: errs } = validateFormData(formData);
    if (!isValid) {
      setErrors(errs);
      // التمرير لأول خطأ
      const firstError = Object.keys(errs)[0];
      const el = document.getElementsByName(firstError)[0];
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);
    setErrors({});
    try {
      const result = await submitOrder(formData);
      if (result.success && result.whatsappUrl) {
        setOrderSuccess(true);
        setWhatsappUrl(result.whatsappUrl);
        window.open(result.whatsappUrl, "_blank");
      } else {
        setErrors(result.errors || { submit: "حدث خطأ في معالجة طلبك" });
      }
    } catch {
      setErrors({ submit: "عذراً، حدث خطأ غير متوقع" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-[#faf9f8]" id="order">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
            <ShoppingCart className="w-4 h-4" />
            <span>طلب آمن ومباشر عبر واتساب</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-stone-900 mb-4 tracking-tight">
            ابدئي رحلة الجمال الآن
          </h2>
          <p className="text-stone-500 text-lg">أكملي البيانات بالأسفل وسيتم تحويلك فوراً للواتساب لتأكيد الطلب</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* الجانب الأيمن: النموذج */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. الكمية */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center font-bold">1</div>
                <h3 className="text-xl font-bold text-stone-800">اختاري الكمية</h3>
              </div>
              <QuantitySelector onQuantityChange={handleQty} />
            </div>

            {/* 2. البيانات الشخصية */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center font-bold">2</div>
                <h3 className="text-xl font-bold text-stone-800">بيانات التوصيل</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label required>الاسم بالكامل</                  Label>
                  <Input 
                    name="name"
                    value={formData.name} 
                    onChange={e => set("name", e.target.value)} 
                    placeholder="الاسم الثلاثي لضمان وصول الطلب" 
                    error={errors.name} 
                  />
                  <FieldError msg={errors.name} />
                </div>
                <div>
                  <Label required>رقم الموبايل</Label>
                    <Input 
                      name="phone"
                      type="tel" 
                      dir="ltr" 
                      value={formData.phone} 
                      onChange={e => set("phone", e.target.value.replace(/\D/g, "").slice(0, 11))} 
                      placeholder="010xxxxxxxxx" 
                      error={errors.phone} 
                    />
                  <FieldError msg={errors.phone} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label required>المحافظة</Label>
                  <Select 
                    name="governorate"
                    value={formData.governorate} 
                    onChange={e => set("governorate", e.target.value)} 
                    error={errors.governorate}
                  >
                    <option value="">اختر المحافظة...</option>
                    {governorates.map(g => <option key={g} value={g}>{g}</option>)}
                  </Select>
                  <FieldError msg={errors.governorate} />
                </div>
                <div>
                  <Label required>المدينة / المركز</Label>
                  <Select 
                    name="city"
                    value={formData.city} 
                    onChange={e => set("city", e.target.value)} 
                    disabled={!formData.governorate} 
                    error={errors.city}
                  >
                    <option value="">اختر المدينة...</option>
                    {formData.governorate && egyptLocations[formData.governorate]?.map(c => <option key={c} value={c}>{c}</option>)}
                  </Select>
                  <FieldError msg={errors.city} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label required>اسم المنطقة / الحي</Label>
                  <Input 
                    name="area"
                    value={formData.area} 
                    onChange={e => set("area", e.target.value)} 
                    placeholder="مثال: الحي السابع" 
                    error={errors.area} 
                  />
                  <FieldError msg={errors.area} />
                </div>
                <div>
                  <Label required>اسم الشارع</Label>
                  <Input 
                    name="street"
                    value={formData.street} 
                    onChange={e => set("street", e.target.value)} 
                    placeholder="اسم الشارع بالتفصيل" 
                    error={errors.street} 
                  />
                  <FieldError msg={errors.street} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label required>رقم العمارة / المبنى</Label>
                  <Input 
                    name="building"
                    value={formData.building} 
                    onChange={e => set("building", e.target.value)} 
                    placeholder="مثال: عمارة رقم 45" 
                    error={errors.building} 
                  />
                  <FieldError msg={errors.building} />
                </div>
                <div>
                  <Label>علامة مميزة (اختياري)</Label>
                  <Input 
                    name="landmark"
                    value={formData.landmark} 
                    onChange={e => set("landmark", e.target.value)} 
                    placeholder="بجوار سوبر ماركت..." 
                  />
                </div>
              </div>
            </div>

            {/* 3. الدفع */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-100 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center font-bold">3</div>
                <h3 className="text-xl font-bold text-stone-800">طريقة الدفع وتأكيد الحجز</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: "vodafone", label: "فودافون كاش", emoji: "📱" },
                  { id: "instapay", label: "إنستا باي", emoji: "💳" },
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => set("paymentMethod", m.id)}
                    className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${formData.paymentMethod === m.id
                      ? "border-rose-500 bg-rose-50/50"
                      : "border-stone-100 hover:border-rose-200"
                      }`}
                  >
                    <div className="flex items-center gap-3 text-right">
                      <span className="text-2xl">{m.emoji}</span>
                      <span className="font-bold text-stone-800">{m.label}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === m.id ? "border-rose-500 bg-rose-500" : "border-stone-200"
                      }`}>
                      {formData.paymentMethod === m.id && <Check className="w-4 h-4 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
              <FieldError msg={errors.paymentMethod} />

              {formData.paymentMethod && (
                <div className="space-y-6 pt-4 animate-in fade-in duration-500">
                  <div className="bg-stone-900 text-white rounded-2xl p-6 text-center">
                    <p className="text-rose-400 text-sm font-bold mb-2">رقم التحويل للمحفظة</p>
                    <p className="text-3xl font-black font-mono tracking-widest mb-2">01159387704</p>
                    <p className="text-stone-400 text-xs">حوّلي المبلغ أولاً ثم أرفقي صورة الإيصال بالأسفل</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Label required>رقم الموبايل المحول منه</Label>
                      <Input 
                        name="transferNumber"
                        type="tel" 
                        dir="ltr" 
                        value={formData.transferNumber} 
                        onChange={e => set("transferNumber", e.target.value.replace(/\D/g, "").slice(0, 11))} 
                        placeholder="010xxxxxxxxx" 
                        error={errors.transferNumber} 
                      />
                      <FieldError msg={errors.transferNumber} />
                    </div>
                    <div>
                      <Label required>الاسم المسجل في المحفظة</Label>
                      <Input 
                        name="transferName"
                        value={formData.transferName} 
                        onChange={e => set("transferName", e.target.value)} 
                        placeholder="الاسم الثلاثي للمحول" 
                        error={errors.transferName} 
                      />
                      <FieldError msg={errors.transferName} />
                    </div>
                  </div>

                  <div>
                    <Label>صورة إيصال التحويل (اختياري - يمكن إرسالها مباشرة على الواتساب)</Label>
                    <input type="file" ref={fileInputRef} onChange={handleUpload} accept="image/*" className="hidden" />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className={`w-full py-8 md:py-12 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-all
                        ${formData.paymentProof ? "border-emerald-400 bg-emerald-50/30" : errors.paymentProof ? "border-red-400 bg-red-50" : "border-stone-200 hover:border-rose-400 hover:bg-rose-50"}`}
                    >
                      {uploading ? (
                        <Spinner />
                      ) : formData.paymentProof ? (
                        <>
                          <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg">
                            <FileCheck className="w-8 h-8" />
                          </div>
                          <p className="font-bold text-emerald-700 text-lg">تم رفع الإيصال بنجاح ✓</p>
                        </>
                      ) : (
                        <>
                          <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
                            <Upload className="w-8 h-8" />
                          </div>
                          <div className="text-center">
                            <p className="font-bold text-stone-700 text-lg">اضغطي هنا لرفع الصورة</p>
                            <p className="text-stone-400 text-sm mt-1 items-center flex justify-center gap-1">
                               <AlertCircle className="w-4 h-4" />
                               صورة سكرين شوت للإيصال
                            </p>
                          </div>
                        </>
                      )}
                    </button>
                    <FieldError msg={errors.paymentProof} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* الجانب الأيسر: ملخص الطلب والزر الثابت */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-stone-900 text-white rounded-3xl p-6 md:p-8 shadow-xl shadow-stone-200 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-rose-400" />
                ملخص الطلب
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-stone-400">سيروم الجمال × {formData.quantity}</span>
                  <span className="font-bold">{calculateTotalPrice(formData.quantity)} ج.م</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-stone-400">الشحن والمصاريف</span>
                   <span className="text-emerald-400 font-bold">مجاناً لفترة محدودة</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-base font-medium">الإجمالي</span>
                  <span className="text-3xl font-black text-rose-400">{formData.totalPrice} ج.م</span>
                </div>
              </div>

              {errors.submit && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-3 rounded-xl mb-4 text-xs font-semibold">
                  {errors.submit}
                </div>
              )}

              {orderSuccess ? (
                <a
                  href={whatsappUrl || ""}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all text-lg shadow-lg shadow-emerald-900/40"
                >
                  <span>أرسلي الطلب الآن</span>
                  <ShoppingCart className="w-6 h-6" />
                </a>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all text-lg shadow-lg shadow-rose-900/40 active:scale-[0.98] disabled:opacity-50"
                  aria-label="تأكيد الطلب وأرسل واتساب"
                >
                  {loading ? <Spinner /> : (
                    <>
                      <span>تأكيد الطلب عبر واتساب</span>
                      <ShoppingCart className="w-6 h-6" />
                    </>
                  )}
                </button>
              )}
              
              <p className="text-center text-[10px] text-stone-500 mt-4 leading-relaxed">
                بالضغط على الزر، سيتم فتح تطبيق واتساب تلقائياً لإرسال بيانات طلبك لتأكيد الحجز.
              </p>
            </div>

            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-center gap-3">
              <span className="text-2xl">🎁</span>
              <p className="text-xs text-rose-800 font-bold">خصم "أهل الكرم" ساري حالياً لفترة محدودة</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
