const operations = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "%": (a, b) => a % b,
};
document.querySelector("#calculate").addEventListener("click", () => {
  const a = Number(document.querySelector("#a").value),
    b = Number(document.querySelector("#b").value),
    op = document.querySelector("#op").value;
  document.querySelector("#calcResult").textContent =
    !Number.isFinite(a) || !Number.isFinite(b)
      ? "Nhập hai số hợp lệ."
      : (op === "/" || op === "%") && b === 0
        ? "Không thể chia cho 0."
        : `Kết quả: ${operations[op](a, b)}`;
});
document.querySelector("#average").addEventListener("click", () => {
  const s = [1, 2, 3].map((i) =>
    Number(document.querySelector(`#score${i}`).value),
  );
  document.querySelector("#averageResult").textContent = s.every(
    (x) => x >= 0 && x <= 10,
  )
    ? `Điểm trung bình: ${(s.reduce((a, b) => a + b, 0) / 3).toFixed(2)}`
    : "Điểm phải trong khoảng 0–10.";
});
document.querySelector("#order").addEventListener("click", () => {
  const p = Number(price.value),
    q = Number(qty.value),
    d = Number(discount.value);
  orderResult.textContent =
    p >= 0 && q > 0 && d >= 0 && d <= 100
      ? `Thành tiền: ${(p * q * (1 - d / 100)).toLocaleString("vi-VN")} đ`
      : "Kiểm tra đơn giá, số lượng và giảm giá.";
});
