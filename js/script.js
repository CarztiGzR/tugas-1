document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modalBody");
    const closeBtn = document.querySelector(".close");

    const validEmail = "admin@gmail.com";
    const validPassword = "123456";

    // LOGIN
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            alert("Semua field harus diisi!");
            return;
        }

        if (email === validEmail && password === validPassword) {
            alert("Login berhasil!");

            // simpan status login
            localStorage.setItem("isLogin", "true");
            localStorage.setItem("userEmail", email);

            // pindah ke dashboard
            window.location.href = "login.html";
        } else {
            alert("Email / Password salah!");
        }
    });

    // MODAL LUPA PASSWORD
    document.getElementById("forgotBtn").onclick = () => {
        modal.style.display = "block";
        modalBody.innerHTML = `
            <h3>Lupa Password</h3>
            <input type="email" placeholder="Masukkan Email">
            <button>Kirim</button>
        `;
    };

    // MODAL DAFTAR
    document.getElementById("registerBtn").onclick = () => {
        modal.style.display = "block";
        modalBody.innerHTML = `
            <h3>Daftar</h3>
            <input type="text" placeholder="Nama">
            <input type="email" placeholder="Email">
            <input type="password" placeholder="Password">
            <button>Daftar</button>
        `;
    };

    // TUTUP MODAL
    closeBtn.onclick = () => modal.style.display = "none";

    window.onclick = (e) => {
        if (e.target.classList.contains("modal")) {
            modal.style.display = "none";
        }
    };
});