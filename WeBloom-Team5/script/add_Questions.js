//for change icon
function toggleIcons() {
    var editIcon = document.getElementById("edit");

    if (editIcon.src.endsWith("edit-icon.png")) {
        editIcon.src = "assets/images/cancel-icon.png";
    } else {
        editIcon.src = "assets/images/edit-icon.png";
    }
}