class Email {
    kirim(penerima, pesan) {
        console.log(`[Email] Ke ${penerima}@mail.com: ${pesan}`);
    }
}

class SMS {
    kirim(penerima, pesan) {
        if (pesan.length > 20) {
            pesan = pesan.substring(0, 20) + "...";
        }

        console.log(`[SMS] Ke ${penerima}: ${pesan}`);
    }
}

class Push {
    kirim(penerima, pesan) {
        console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
    }
}

class NotifikasiFactory {
    buat(jenis) {
        jenis = jenis.toLowerCase().trim();

        if (jenis === "email") {
            return new Email();
        } else if (jenis === "sms") {
            return new SMS();
        } else if (jenis === "push") {
            return new Push();
        } else {
            throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
        }
    }
}

const factory = new NotifikasiFactory();

["email", " SMS ", "Push"].forEach((j) =>
    factory.buat(j).kirim("andi", "Tagihan Anda jatuh tempo besok")
);

try {
    factory.buat("fax");
} catch (e) {
    console.log("Error:", e.message);
}

console.log(factory.buat("EMAIL") instanceof Email);