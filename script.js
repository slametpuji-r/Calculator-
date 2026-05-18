const inputCalcu = document.getElementById("display");

window.appendDisplay = function(num){
    inputCalcu.value += num;
}

window.calcu = function(){
    try{
        inputCalcu.value = eval(inputCalcu.value);
    }
    catch(error){
        inputCalcu.value = "error";
    }
}

window.delall = function(){
    inputCalcu.value = "";
}

