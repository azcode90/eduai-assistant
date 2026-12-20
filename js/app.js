
/* =================================
   EDUAI ASSISTANT
   Main JavaScript
================================= */

// Ambil elemen tombol
const startButton = document.getElementById("startButton");

// Fungsi ketika tombol Mulai diklik
function startApplication() {
    const welcomeSection = document.querySelector(".welcome");

    welcomeSection.innerHTML = `
        <h2>Selamat Datang!</h2>
        <p>
            EduAI Assistant sedang dipersiapkan.
            Nantinya, aplikasi ini akan membantu guru
            merancang pembelajaran dengan dukungan AI.
        </p>
        <p><strong>Coming Soon: AI Lesson Planner</strong></p>
        <button id="backButton">Kembali</button>
    `;

    // Tambahkan fungsi tombol kembali
    document.getElementById("backButton").addEventListener("click", () => {
        location.reload();
    });
}

// Jalankan fungsi ketika tombol diklik
if (startButton) {
    startButton.addEventListener("click", startApplication);
}

console.log("EduAI Assistant berhasil dimuat.");
