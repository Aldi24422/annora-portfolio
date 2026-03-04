// Pilih semua section dan link navigasi
const sections = document.querySelectorAll('header, section');
const navLinks = document.querySelectorAll('.nav-link');

// Jalankan fungsi saat di-scroll
window.addEventListener('scroll', () => {
    activeNavigation();
    reveal();
});

// 1. Fungsi Active Navigation (Indikator Menu)
function activeNavigation() {
    let current = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Deteksi jika user sudah scroll melewati 1/3 section
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
}

// 2. Fungsi Scroll Reveal (Animasi Berulang)
function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    var windowHeight = window.innerHeight;
    var elementVisible = 150; // Jarak toleransi dari bawah layar

    for (var i = 0; i < reveals.length; i++) {
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementBottom = reveals[i].getBoundingClientRect().bottom;

        // LOGIKA:
        // Jika bagian atas elemen masuk ke layar (elementTop < windowHeight)
        // DAN
        // Jika bagian bawah elemen belum lewat jauh ke atas (elementBottom > 0)
        if (elementTop < windowHeight - elementVisible && elementBottom > 0) {
            reveals[i].classList.add('active');
        } 
        // JIKA KELUAR LAYAR (Reset Animasi)
        else {
            reveals[i].classList.remove('active'); 
        }
    }
}

// Panggil sekali saat loading agar elemen hero langsung muncul
reveal();