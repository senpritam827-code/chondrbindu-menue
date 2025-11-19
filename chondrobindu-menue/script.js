document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.classList.add("clicked");

        setTimeout(() => btn.classList.remove("clicked"), 200);

        if (btn.textContent === "Order") {
            btn.textContent = "Cancel";
            btn.classList.add("cancel");
        } else {
            btn.textContent = "Order";
            btn.classList.remove("cancel");
        }
    });
});
