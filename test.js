// test.js örneği
import assert from "node:assert";
import { kontrol } from "./index.js"; // Ana dosya adın farklıysa güncelle

// Normal durum testi
assert.strictEqual(kontrol(5), "Normal");
assert.strictEqual(kontrol(8), "Normal");

// Riskli durum testi
assert.strictEqual(kontrol(8.1), "Riskli");
assert.strictEqual(kontrol(15), "Riskli");

// Hatalı girdi testi (önceki adımda eklediğimiz koruma için)
assert.throws(() => kontrol("abc"), /Gecersiz sicaklik degeri/);

console.log("Tum testler basariyla gecti!");
