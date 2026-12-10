export function kontrol(sicaklik) {
    if (typeof sicaklik !== "number" || !Number.isFinite(sicaklik)) {
        throw new Error("Gecersiz sicaklik degeri");
    }

    if (sicaklik > 8) {
        return "Riskli";
    }

    return "Normal";
}

export default {
    async fetch(request) {
        const url = new URL(request.url);
        const hamDeger = url.searchParams.get("sicaklik");

        // Parametre yoksa veya sadece boşluktan oluşuyorsa
        if (!hamDeger || hamDeger.trim() === "") {
            return new Response("Gecerli sicaklik giriniz", {
                status: 400
            });
        }

        // Virgül ile girilen ondalıklı sayıları (örn: 8,5) noktaya çevir
        const temizDeger = hamDeger.trim().replace(",", ".");
        const sicaklik = Number(temizDeger);

        // Geçerli bir sayı değilse veya mantıksız uç değerlerdeyse (opsiyonel sınır)
        if (!Number.isFinite(sicaklik)) {
            return new Response("Gecerli bir sayisal sicaklik giriniz", {
                status: 400
            });
        }

        const sonuc = kontrol(sicaklik);

        console.log("Sicaklik:", sicaklik, "Sonuc:", sonuc);

        return new Response(`Sonuc: ${sonuc}`, {
            headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
    }
};
