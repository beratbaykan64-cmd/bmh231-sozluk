let tumKavramlar = [];
let seciliHafta = "tumu";

const durumIletisi = document.getElementById("durum-iletisi");
const kartListesi = document.getElementById("kart-listesi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugme");
const temaDugmesi = document.getElementById("tema-dugmesi");

function kartlariCiz(liste) {
  kartListesi.innerHTML = "";

  liste.forEach((kavram) => {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim;

    const ingilizceSpan = document.createElement("span");
    ingilizceSpan.className = "ingilizce";
    ingilizceSpan.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizceSpan);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = `Hafta ${kavram.hafta}`;

    const tanimP = document.createElement("p");
    tanimP.textContent = kavram.tanim;

    const ornekP = document.createElement("p");
    ornekP.className = "ornek";
    ornekP.textContent = `Örnek: ${kavram.ornek}`;

    kart.appendChild(baslik);
    kart.appendChild(etiket);
    kart.appendChild(tanimP);
    kart.appendChild(ornekP);

    kartListesi.appendChild(kart);
  });
}

function filtreleVeCiz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const filtrelenmis = tumKavramlar.filter((kavram) => {
    const haftaUygun =
      seciliHafta === "tumu" || String(kavram.hafta) === seciliHafta;

    const terimMetni = String(kavram.terim || "").toLocaleLowerCase("tr");
    const tanimMetni = String(kavram.tanim || "").toLocaleLowerCase("tr");
    const aramaUygun =
      aranan === "" ||
      terimMetni.includes(aranan) ||
      tanimMetni.includes(aranan);

    return haftaUygun && aramaUygun;
  });

  kartlariCiz(filtrelenmis);

  if (filtrelenmis.length === 0) {
    durumIletisi.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durumIletisi.textContent = `${filtrelenmis.length} kavram gösteriliyor`;
  }
}

async function kavramlariYukle() {
  durumIletisi.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    const veri = await yanit.json();
    if (!Array.isArray(veri)) {
      throw new Error("Geçersiz JSON dizisi");
    }

    tumKavramlar = veri;
    filtreleVeCiz();
  } catch (hata) {
    kartListesi.innerHTML = "";
    durumIletisi.textContent = `Kavramlar yüklenirken bir hata oluştu: ${hata.message}`;
  }
}

aramaKutusu.addEventListener("input", filtreleVeCiz);

haftaDugmeleri.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    haftaDugmeleri.forEach((d) => d.classList.remove("secili"));
    dugme.classList.add("secili");
    seciliHafta = dugme.dataset.hafta;
    filtreleVeCiz();
  });
});

if (temaDugmesi) {
  temaDugmesi.addEventListener("click", () => {
    const koyuAktif = document.body.classList.toggle("koyu-tema");
    temaDugmesi.textContent = koyuAktif ? "Açık Tema" : "Koyu Tema";
  });
}

kavramlariYukle();
