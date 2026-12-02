// 1. استخدام let للمتغيرات التي تتغير مع تفاعل العميل
const TELEGRAM_TOKEN = "9273512911:AAHsNMxtuhtBX-V9_ctf018wPyBo7AqiM7k";
const CHAT_ID = "8668520958";
let cart = [
  { id: 1, name: "ساعة ذكية", price: 350, quantity: 2 },
  { id: 2, name: "سماعة بلوتوث", price: 150, quantity: 1 }
];
let shippingCost = 0;

// 2. دالة لحساب إجمالي المنتجات ديناميكياً
function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// 3. تحديث الإجمالي عند تغيير المحافظة
governorateSelect.addEventListener("change", function () {
  shippingCost = Number(this.value);
  const subtotal = calculateSubtotal();
  const total = subtotal + shippingCost;

  console.log("تفاصيل السلة:", cart);
  console.log("إجمالي المنتجات:", subtotal, "الشحن:", shippingCost, "الإجمالي النهائي:", total);

  shippingDisplay.textContent = `${shippingCost} ج.م`;
  totalDisplay.textContent = `${total} ج.م`;
});

// 4. إرسال الطلب مع وجود شروط تحقق (Validation)
orderForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("address").value.trim();

  // شروط التحقق قبل الإرسال
  if (cart.length === 0) {
    alert("سلة المشتريات فارغة! أضف منتجاً واحداً على الأقل.");
    return;
  }

  if (phone.length < 11) {
    console.warn("خطأ: رقم الهاتف غير مكتمل", phone);
    alert("يرجى إدخال رقم هاتف صحيح مكون من 11 رقماً.");
    return;
  }

  const orderData = {
    customer_name: name,
    customer_phone: phone,
    address: address,
    items: cart, // إرسال مصفوفة المنتجات كاملة لقاعدة البيانات
    shipping_cost: shippingCost,
    total_price: calculateSubtotal() + shippingCost
  };

  console.log("جاري إرسال بيانات الطلب إلى Supabase:", orderData);

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      throw new Error("فشل في تسجيل الطلب بالسيرفر");
    }

    console.log("تم تسجيل الطلب بنجاح!");
    cart = []; // تفريغ السلة بعد نجاح الطلب
  } catch (error) {
    console.error("حدث خطأ أثناء الإرسال:", error);
  }
});