let count = 0;
const output = document.querySelector("#count");
document.querySelector("#plus").addEventListener("click", () => {
  output.textContent = String(++count);
});
document.querySelector("#minus").addEventListener("click", () => {
  output.textContent = String(--count);
});
document
  .querySelector("#message")
  .addEventListener(
    "input",
    (event) =>
      (document.querySelector("#live").textContent = event.target.value),
  );
document
  .querySelector("#theme")
  .addEventListener("click", () => document.body.classList.toggle("bg-dark"));
document.querySelector("#add").addEventListener("click", () => {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between";
  li.textContent = document.querySelector("#message").value;
  const del = document.createElement("button");
  del.className = "btn btn-sm btn-outline-danger";
  del.textContent = "Xóa";
  del.addEventListener("click", () => li.remove());
  li.append(del);
  document.querySelector("#items").append(li);
});
