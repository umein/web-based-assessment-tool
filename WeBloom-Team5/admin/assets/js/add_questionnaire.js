function setSchoolYear() {
    const currentYear = new Date().getFullYear();
    document.getElementById("school-year").value = `AY ${currentYear}-${currentYear + 1}`;
}