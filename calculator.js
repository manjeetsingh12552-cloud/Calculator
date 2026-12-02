let string = "";
const box = document.querySelectorAll(".boxes");
const input = document.getElementById('result');
box.forEach((boxes)  => {
    boxes.addEventListener("click", (e) => {
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value = string;
        }
        else if(e.target.innerHTML == "Ac"){
            string = "";
            input.value = string;
        }
        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1);
            input.value = string;
        }
        else{
            string += e.target.innerHTML;
            input.value = string;
        }
    })
})