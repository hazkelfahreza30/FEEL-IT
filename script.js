
import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = "https://czhzochnnduavzojitcw.supabase.co";
const SUPABASE_KEY = "sb_publishable_YpKTER_PkXCPmjtsBAkfyw_-nfKb4On";

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const input = document.getElementById("perasaan");
const tombol = document.getElementById("btnKirim");
const status = document.getElementById("status");

tombol.addEventListener("click", async function () {

    const pesan = input.value.trim();

    if (pesan === "") {
        status.textContent = "Tulis perasaanmu dulu!";
        return;
    }

    tombol.disabled = true;
    tombol.textContent = "MENGIRIM...";
    status.textContent = "";

    try {
        const { error } = await supabase
            .from("perasaan")
            .insert([
                { isi_perasaan: pesan }
            ]);

        if (error) {
            throw error;
        }

        // Pindah halaman setelah berhasil dikirim
        window.location.href = "halamankedua.html";

    } catch (error) {
        status.textContent = "Gagal mengirim: " + error.message;

        tombol.disabled = false;
        tombol.textContent = "KIRIM";
    }
});
