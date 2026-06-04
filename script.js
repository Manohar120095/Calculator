const display = document.getElementById("display");
const error = document.getElementById("error");
function appendValue(value)
{
    error.innerHTML = "";
    display.value += value;
}
function clearDisplay()
{
    display.value = "";
    error.innerHTML = "";
}
function calculate()
{
    try
    {
        let expression = display.value;
        if(expression.includes("/0"))
        {
            error.innerHTML = "Error: Cannot divide by zero!";
            return;
        }
        let result = eval(expression);
        if(result == Infinity || result == -Infinity)
        {
            error.innerHTML = "Error: Cannot divide by zero!";
            return;
        }
        if(isNaN(result))
        {
            error.innerHTML = "Invalid Expression!";
            return;
        }
        display.value = result;
    }
    catch
    {
        error.innerHTML = "Invalid Expression!";
    }
}