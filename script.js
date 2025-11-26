function updateProfile() { /*Used to execute the profile update function when clicked*/

    /* Get the value of each input field.
     If the field is empty, use "-" as the default display. */

    const nama = document.getElementById("inputNama").value || "-";
    const nim = document.getElementById("inputNIM").value || "-";
    const prodi = document.getElementById("inputProdi").value || "-";
    const jk = document.getElementById("inputJK").value || "-";

    const hobi = document.getElementById("inputHobi").value || "-";
    const skill = document.getElementById("inputSkill").value || "-";
    const cita = document.getElementById("inputCita").value || "-";

    /* Update the displayed profile data on the page
     by replacing the text content inside the corresponding elements. */

    document.getElementById("namaDisplay").textContent = nama;
    document.getElementById("nimDisplay").textContent = nim;
    document.getElementById("prodiDisplay").textContent = prodi;
    document.getElementById("jkDisplay").textContent = jk;

    document.getElementById("hobiDisplay").textContent = hobi;
    document.getElementById("skillDisplay").textContent = skill;
    document.getElementById("citaDisplay").textContent = cita;
}
