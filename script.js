const input = document.getElementById("input");

function display(val) {
    input.value += val;
}

function result() {
    try {
        input.value = eval(input.value);
    }
    catch (e) {
        input.value = "Error"
    }
}

function clearInput() {
    input.value = "";
} 

