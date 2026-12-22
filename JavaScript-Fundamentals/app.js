const product = {
  name: "Chuột",
  price: 250000,
  quantity: Number(document.querySelector("#quantity").value),
};
function calculateTotal(item) {
  return item.price * item.quantity;
}
document.querySelector("#run").addEventListener("click", () => {
  product.quantity = Number(document.querySelector("#quantity").value);
  product.price = Number(document.querySelector("#unit-price").value);

  if (
    !Number.isFinite(product.quantity) ||
    product.quantity < 1 ||
    !Number.isFinite(product.price) ||
    product.price < 0
  ) {
    document.querySelector("#output").textContent =
      "Số lượng phải lớn hơn 0 và đơn giá không được âm.";
    return;
  }

  const total = calculateTotal(product);
  const bulkDiscount = product.quantity >= 10 ? total * 0.1 : 0;
  const finalTotal = total - bulkDiscount;
  const shipping =
    finalTotal >= 500000 ? "Miễn phí giao hàng" : "Phí giao hàng 30000đ",
    voucher =
      finalTotal > 3000000 ? "Tặng voucher 100000đ" : "Không có voucher",
    discountText =
      bulkDiscount > 0
        ? `Giảm mua số lượng (10%): ${bulkDiscount.toLocaleString("vi-VN")} đ`
        : "Không được giảm giá số lượng";
  document.querySelector("#output").textContent =
    `${product.name}: ${finalTotal.toLocaleString("vi-VN")} đ · ${shipping} · ${voucher} · ${discountText}`;
});
