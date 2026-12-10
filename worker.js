export function kontrol(sicaklik) {
    if (sicaklik > 8) {
        return "Riskli";
    }

    return "Normal";
}

export default {
    async fetch(request) {
        const url = new URL(request.url);
        const deger = url.searchParams.get("sicaklik");

        if (
            deger === null ||
            deger.trim() === "" ||
            !Number.isFinite(Number(deger))
        ) {
            return new Response("Gecerli sicaklik giriniz", {
                status: 400
            });
        }

        const sicaklik = Number(deger);
        const sonuc = kontrol(sicaklik);

        console.log("Sicaklik:", sicaklik, "Sonuc:", sonuc);

        return new Response("Sonuc: " + sonuc);
    }
};
