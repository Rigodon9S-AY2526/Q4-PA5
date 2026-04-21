function countPassword() {
    let password = "";
    
    do {
    password = window.prompt("Enter a password longer than 6 characters", "");
    }

    while (password.length <= 6);
    window.alert("Entered password: " + password);
}