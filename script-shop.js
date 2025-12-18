// Функция показа / скрытия аннотации
function toggleDesc(id) {
    const desc = document.getElementById("desc" + id);

    if (desc.style.display === "block") {
        desc.style.display = "none";
    } else {
        desc.style.display = "block";
    }
}
