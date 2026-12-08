
function bukaHalaman(id, tombol) {
    document.querySelectorAll(".container .section").forEach(function(section) {
        section.classList.remove("active");
    });

    var halaman = document.getElementById(id);
    if (halaman) {
        halaman.classList.add("active");
    }

    document.querySelectorAll(".nav button").forEach(function(btn) {
        btn.classList.remove("active");
    });
    tombol.classList.add("active");
}
