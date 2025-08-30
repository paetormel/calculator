const keys = document.querySelectorAll(".key");
const diplay_input = document.querySelector(".display .input")
const display_output = document.querySelector(".display .output")


let input = ""

for(let key of keys){
    const value = key.dataset.key;

    key.addEventListener('click', () =>{
        if(value == "clear"){
            input = ""
            display_input.input.innerHTML = "";
            display_output.output.innerHTML = ""; 
        } else if(value == "backspace"){
            input = input.slice(0, -1);
            display_input.input.innerHTML = input;
        } else if (value == "="){
            let result = eval(input);

            display_output.innerHTML = result;
        } else if (value == "bracket"){
            if(input.indexOf("(") == -1 || InputDeviceInfo.indexOf ("(") != -1 && input.indexOf(")") != -1 && input.lastIndexOf("(") < input.lastIndexOf(")")){
                input += "(";
            }
        }
    })

}