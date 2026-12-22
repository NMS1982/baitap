const form = document.querySelector("#register");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let valid = true;
  const name = document.querySelector("#name"),
    email = document.querySelector("#email");
  document.querySelector("#nameError").textContent = name.value.trim()
    ? ""
    : "Vui lòng nhập họ tên.";
  document.querySelector("#emailError").textContent =
    email.validity.valid && email.value ? "" : "Email chưa hợp lệ.";
  valid =
    !!name.value.trim() &&
    email.validity.valid &&
    !!email.value &&
    document.querySelector("#agree").checked;
  document.querySelector("#result").textContent = valid
    ? `Đã mô phỏng gửi cho ${name.value} (${document.querySelector("#role").value}).`
    : "Vui lòng sửa lỗi và xác nhận đồng ý.";
});
document.querySelector("#reset").addEventListener("click", () => {
  document.querySelector("#result").textContent = "";
  document.querySelector("#nameError").textContent = "";
  document.querySelector("#emailError").textContent = "";
});
