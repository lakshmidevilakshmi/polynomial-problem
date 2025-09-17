const fs = require("fs");
const json = JSON.parse(fs.readFileSync("data.json", "utf8"));

const n = json.keys.n;
const k = json.keys.k;
const roots = [];

for (let i = 1; i <= n; i++) {
  if (!json[i]) continue;
  const base = parseInt(json[i].base, 10);
  const value = json[i].value.toLowerCase();
  roots.push(BigInt(parseInt(value, base)));
}

const chosen = roots.slice(0, k);
let coeffs = [1n];

for (const r of chosen) {
  const newCoeffs = Array(coeffs.length + 1).fill(0n);
  for (let i = 0; i < coeffs.length; i++) {
    newCoeffs[i + 1] += coeffs[i];
    newCoeffs[i] += coeffs[i] * (-r);
  }
  coeffs = newCoeffs;
}

console.log(coeffs[0].toString());
