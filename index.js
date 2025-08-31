let display = document.getElementById("display");

function appendtodispaly(input)
{
    if (input === '√') {
        display.value += '√';
    } else {
        display.value += input;
    }
    
}
function cleardisplay()
{
    display.value="";
}
function calculate()
{
    try{
        let expression = display.value.replace(/√(\d+)/g, 'Math.sqrt($1)');
        display.value = eval(expression);
    }
    catch(error)
    {
        display.value = "error";
    }
}