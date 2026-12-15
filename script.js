
let tip = 0;

function calculate() {
    let bill = Number(document.getElementById("bill").value);
    let people = Number(document.getElementById("people").value);

    if (bill <= 0 || people <= 0) return;

    let tipAmount = (bill * tip / 100) / people;
    let total = (bill + bill * tip / 100) / people;

    document.getElementById("tipAmount").textContent = "$" + tipAmount.toFixed(2);
    document.getElementById("total").textContent = "$" + total.toFixed(2);
}

document.querySelectorAll(".tip").forEach(button => {
    button.addEventListener("click", function() {
        tip = Number(this.dataset.tip);
        calculate();
    });
});

document.getElementById("bill").addEventListener("input", calculate);
document.getElementById("people").addEventListener("input", calculate);

document.getElementById("reset").addEventListener("click", function() {
    document.getElementById("bill").value = "";
    document.getElementById("people").value = "";
    document.getElementById("tipAmount").textContent = "$0.00";
    document.getElementById("total").textContent = "$0.00";
    tip = 0;
});
