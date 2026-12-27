document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const result = document.getElementById("result");
    const savedTotal = localStorage.getItem("studentTotal");
    const savedAverage = localStorage.getItem("studentAverage");
    const savedStatus = localStorage.getItem("studentStatus");

if (savedTotal !== null) {
    result.innerHTML = `
        <h3>Last Saved Result</h3>
        <p>Total: ${savedTotal}</p>
        <p>Average: ${Number(savedAverage).toFixed(2)}%</p>
        <p>Status: ${savedStatus}</p>
    `;
}

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const inputs = form.querySelectorAll('input[type="number"]');

        let total = 0;

        for (let input of inputs) {
            let mark = Number(input.value);

            if (input.value === "" || mark < 0 || mark > 100) {
                alert("Please enter marks between 0 and 100");
                return;
            }

            total += mark;
        }

        let average = total / inputs.length;

        let status = Array.from(inputs).every(
            input => Number(input.value) >= 35
        ) ? "PASS" : "FAIL";

        result.innerHTML = `
            <h3>Result</h3>
            <p>Total: ${total} / ${inputs.length * 100}</p>
            <p>Average: ${average.toFixed(2)}%</p>
            <p>Status: ${status}</p>
        `;
         localStorage.setItem("studentTotal", total);
         localStorage.setItem("studentAverage", average);
         localStorage.setItem("studentStatus", status);
        result.style.backgroundColor =
            status === "PASS" ? "#d1fae5" : "#fee2e2";
    });

    form.addEventListener("reset", function () {
        result.innerHTML = "";
        result.style.backgroundColor = "transparent";
    });

});