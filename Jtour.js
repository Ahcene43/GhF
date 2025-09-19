// 🟢 أسعار التوصيل لكل ولاية
const deliveryPrices = {
  "أدرار": { "home": 1100, "desk": 600 },
  "الشلف": { "home": 700, "desk": 400 },
  "الأغواط": { "home": 900, "desk": 500 },
  "أم البواقي": { "home": 650, "desk": 400 },
  "باتنة": { "home": 700, "desk": 400 },
  "بجاية": { "home": 700, "desk": 400 },
  "بسكرة": { "home": 900, "desk": 500 },
  "بشار": { "home": 1100, "desk": 600 },
  "البليدة": { "home": 500, "desk": 250 },
  "البويرة": { "home": 700, "desk": 400 },
  "تمنراست": { "home": 1300, "desk": 800 },
  "تبسة": { "home": 700, "desk": 400 },
  "تلمسان": { "home": 800, "desk": 400 },
  "تيارت": { "home": 800, "desk": 400 },
  "تيزي وزو": { "home": 700, "desk": 400 },
  "الجزائر": { "home": 500, "desk": 250 },
  "الجلفة": { "home": 900, "desk": 500 },
  "جيجل": { "home": 700, "desk": 400 },
  "سطيف": { "home": 700, "desk": 400 },
  "سعيدة": { "home": 800, "desk": 400 },
  "سكيكدة": { "home": 600, "desk": 400 },
  "سيدي بلعباس": { "home": 700, "desk": 400 },
  "عنابة": { "home": 700, "desk": 400 },
  "قالمة": { "home": 600, "desk": 400 },
  "قسنطينة": { "home": 600, "desk": 400 },
  "المدية": { "home": 700, "desk": 400 },
  "مستغانم": { "home": 700, "desk": 400 },
  "المسيلة": { "home": 800, "desk": 400 },
  "معسكر": { "home": 700, "desk": 400 },
  "ورقلة": { "home": 900, "desk": 500 },
  "وهران": { "home": 800, "desk": 400 },
  "البيض": { "home": 800, "desk": 500 },
  "إليزي": { "home": 1300, "desk": 600 },
  "برج بوعريريج": { "home": 700, "desk": 400 },
  "بومرداس": { "home": 700, "desk": 400 },
  "الطارف": { "home": 700, "desk": 400 },
  "تندوف": { "home": 1300, "desk": 600 },
  "تيسمسيلت": { "home": 800, "desk": 400 },
  "الوادي": { "home": 900, "desk": 500 },
  "خنشلة": { "home": 700, "desk": 500 },
  "سوق أهراس": { "home": 700, "desk": 400 },
  "تيبازة": { "home": 700, "desk": 400 },
  "ميلة": { "home": 500, "desk": 0 },
  "عين الدفلى": { "home": 700, "desk": 400 },
  "النعامة": { "home": 800, "desk": 500 },
  "عين تموشنت": { "home": 800, "desk": 400 },
  "غرداية": { "home": 900, "desk": 500 },
  "غليزان": { "home": 700, "desk": 400 }
};

// 🟢 عناصر الصفحة
const quantitySelect = document.getElementById("quantity");
const totalCountDiv = document.getElementById("totalCountDiv");
const totalCountInput = document.getElementById("totalCount");
const piecesContainer = document.getElementById("piecesContainer");
const priceDiv = document.getElementById("price");
const totalFinalDiv = document.getElementById("totalFinal");
const wilayaSelect = document.getElementById("wilayaSelect");
const deliveryTypeSelect = document.getElementById("deliveryType");
const modal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModal");

// 🟢 إدخال الولايات
Object.keys(deliveryPrices).forEach(w => {
  const opt = document.createElement("option");
  opt.value = w;
  opt.textContent = w;
  wilayaSelect.appendChild(opt);
});

// 🟢 توليد القطع
function renderPieces(total) {
  piecesContainer.innerHTML = "";
  for (let i = 1; i <= total; i++) {
    const div = document.createElement("div");
    div.className = "piece";
    div.innerHTML = `
      <h3>👖 القطعة ${i}</h3>
      <label>🎨 اللون:</label>
      <select name="color${i}" required>
        <option value="أبيض">أبيض</option>
        <option value="أسود">أسود</option>
        <option value="رمادي">رمادي</option>
      </select>
      <label>📏 المقاس:</label>
      <select name="size${i}" required>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
        <option value="XXL">XXL</option>
      </select>
    `;
    piecesContainer.appendChild(div);
  }
  updatePrice(total);
}

// 🟢 تحديث الفورم
function updateForm() {
  const qty = parseInt(quantitySelect.value);
  if (qty < 3) {
    totalCountDiv.classList.add("hidden");
    renderPieces(qty);
  } else {
    totalCountDiv.classList.remove("hidden");
    const total = Math.max(parseInt(totalCountInput.value) || 3, 3);
    renderPieces(total);
  }
}

// 🟢 حساب السعر
function updatePrice(totalPieces) {
  let productPrice = totalPieces === 1 ? 2300 : totalPieces === 2 ? 4000 : totalPieces * 2000;
  const wilaya = wilayaSelect.value;
  const deliveryType = deliveryTypeSelect.value;
  const deliveryCost = deliveryPrices[wilaya] ? deliveryPrices[wilaya][deliveryType] : 0;
  const total = productPrice + deliveryCost;
  priceDiv.textContent = `💰 السعر:(${productPrice} + ${deliveryCost} توصيل)`;
  totalFinalDiv.textContent = `💸 السعر الكلي: ${total} دج`;
}

// 🟢 الأحداث
quantitySelect.addEventListener("change", updateForm);
totalCountInput.addEventListener("input", () => {
  const total = Math.max(parseInt(totalCountInput.value) || 3, 3);
  renderPieces(total);
});
wilayaSelect.addEventListener("change", () => {
  const qty = parseInt(quantitySelect.value);
  const totalPieces = qty >= 3 ? Math.max(parseInt(totalCountInput.value) || 3, 3) : qty;
  updatePrice(totalPieces);
});
deliveryTypeSelect.addEventListener("change", () => {
  const qty = parseInt(quantitySelect.value);
  const totalPieces = qty >= 3 ? Math.max(parseInt(totalCountInput.value) || 3, 3) : qty;
  updatePrice(totalPieces);
});

// 🟢 إغلاق المودال
closeModalBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };

// 🟢 إرسال الطلب
document.getElementById("orderForm").addEventListener("submit", async function(e){
  e.preventDefault();
  const formData = new FormData(this);

  const pieces = document.querySelectorAll(".piece");
  let details = "";
  pieces.forEach((piece, i) => {
    const color = piece.querySelector(`select[name="color${i+1}"]`).value;
    const size = piece.querySelector(`select[name="size${i+1}"]`).value;
    details += `قطعة ${i+1}: ${color} - ${size} | `;
  });

  formData.append("details", details.trim());
  formData.append("totalPieces", pieces.length);

  const totalPieces = pieces.length;

// حساب السعر
let productPrice = totalPieces === 1 ? 2300 : totalPieces === 2 ? 4000 : totalPieces * 2000;
const wilaya = wilayaSelect.value;
const deliveryType = deliveryTypeSelect.value;
const deliveryCost = deliveryPrices[wilaya] ? deliveryPrices[wilaya][deliveryType] : 0;
const totalPrice = productPrice + deliveryCost;

// أضفها إلى formData
formData.append("productPrice", productPrice);
formData.append("deliveryCost", deliveryCost);
formData.append("totalPrice", totalPrice);
  
  
  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycbwcdS8gyzIf9ylKQClyCNCyLKLmcmHylcuESg6cFTXIM_IKeN7sMoeZ8W12_mCpYpeI/exec", {
      method:"POST",
      body:formData
    });
    await response.text();
    modal.style.display = "flex";
    this.reset();
    updateForm();
  } catch(err) {
    alert("❌ خطأ: " + err.message);
  }
});

// 🟢 تهيئة
updateForm();