// ამინდის აპი
const city = "Tbilisi";
const temp = 18;
const isRaining = true;

if (!city) {
    console.log ("Please choose a city");
} else {
if (temp < 0) {
    console.log(`${city}: ${temp}°C Freezing`);
  } else if (temp < 15) {
    console.log(`${city}: ${temp}°C Cold`);
  } else if (temp < 25) {
    console.log(`${city}: ${temp}°C Nice`);
  } else {
    console.log(`${city}: ${temp}°C Hot`);
  }

  if (isRaining && temp < 0) {
    console.log("Snow is possible");
  }

  console.log(isRaining ? "Take an umbrella" : "No umbrella needed");
}