document.getElementById("convertBtn").addEventListener("click", function () {
    let temp = parseFloat(document.getElementById("tempInput").value);
    let unit = document.getElementById("unitSelect").value;
    let resultDiv = document.getElementById("result");

    if (isNaN(temp)) {
        resultDiv.innerHTML = "❌ Please enter a valid number.";
        return;
    }

    let converted = "";

    if (unit === "celsius") {
        converted = `${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
    } 
    else if (unit === "fahrenheit") {
        converted = `${((temp - 32) * 5/9).toFixed(2)} °C | ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
    } 
    else if (unit === "kelvin") {
        converted = `${(temp - 273.15).toFixed(2)} °C | ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
    }

    resultDiv.innerHTML = `Converted: ${converted}`;
});
