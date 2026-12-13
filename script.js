function checkNumber() {
    var x = document.getElementById("number").value;
    var result = document.getElementById("result");

    if (x === "10") {
        result.innerHTML = "yes";
    }
    else {
        result.innerHTML = "no";
    }
}