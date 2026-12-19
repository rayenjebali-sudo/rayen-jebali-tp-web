// Les unités de longueur et de masse sont converties via une unité de référence.
const units = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344 },
  mass: { kg: 1, g: 0.001, mg: 0.000001, tonne: 1000, lb: 0.45359237 }
};
const category = document.getElementById("category");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const valueInput = document.getElementById("value");
const result = document.getElementById("result");
const errorMessage = document.getElementById("error-message");

// Remplit les listes d'unités selon la catégorie choisie.
function updateUnits() {
  const selectedCategory = category.value;
  let options;
  if (selectedCategory === "temperature") {
    options = ["Celsius", "Fahrenheit", "Kelvin"];
  } else {
    options = Object.keys(units[selectedCategory]);
  }

  fromUnit.innerHTML = "";
  toUnit.innerHTML = "";
  options.forEach(function (unit) {
    fromUnit.add(new Option(unit, unit));
    toUnit.add(new Option(unit, unit));
  });
  if (options.length > 1) toUnit.selectedIndex = 1;
  result.textContent = "—";
  errorMessage.textContent = "";
}

// Convertit une température vers Celsius, puis vers l'unité demandée.
function convertTemperature(value, from, to) {
  let celsius;
  if (from === "Celsius") celsius = value;
  if (from === "Fahrenheit") celsius = (value - 32) * 5 / 9;
  if (from === "Kelvin") celsius = value - 273.15;

  if (to === "Celsius") return celsius;
  if (to === "Fahrenheit") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

// Effectue la conversion et affiche un résultat arrondi.
function convert() {
  const value = Number(valueInput.value);
  if (valueInput.value.trim() === "" || !Number.isFinite(value)) {
    errorMessage.textContent = "Veuillez saisir une valeur numérique.";
    result.textContent = "—";
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;
  let converted;

  if (category.value === "temperature") {
    converted = convertTemperature(value, from, to);
    if (to === "Kelvin" && converted < 0) {
      errorMessage.textContent = "Une température en Kelvin ne peut pas être négative.";
      result.textContent = "—";
      return;
    }
  } else {
    converted = value * units[category.value][from] / units[category.value][to];
  }

  errorMessage.textContent = "";
  result.textContent = Number(converted.toFixed(6)).toLocaleString("fr-FR") + " " + to;
}

category.addEventListener("change", updateUnits);
document.getElementById("convert-button").addEventListener("click", convert);
document.getElementById("swap-button").addEventListener("click", function () {
  const previousFrom = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = previousFrom;
  if (valueInput.value.trim() !== "") convert();
});
valueInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") convert();
});

updateUnits();
