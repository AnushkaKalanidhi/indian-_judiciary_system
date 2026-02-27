
function validateForm() {
    var username = document.forms["loginForm"]["username"].value;
    if (username == "") {
        alert("Username must be filled out");
        return false;
    }
}
