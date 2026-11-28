import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// GANTI DENGAN DATA PROJECT KAMU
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
    status.textContent = "Mengirim...";

    const { error } = await supabase
        .from("perasaan")
        .insert([
            { isi_perasaan: pesan }
        ]);

    tombol.disabled = false;

    if (error) {
        status.textContent = "Gagal mengirim: " + error.message;
        return;
    }

    status.textContent = "YEY,Pesanmu Berhasil Dikirim! ❤️";
    input.value = "";
});
