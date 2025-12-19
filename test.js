//匿名格式
/*var sum = function (a,b)
{
    return a + b
}

alert (sum(10,20));
window.alert(sum(10,20));
*/

//自定義function
function greet() {
    const name = document.getElementById("userName").value
    console.log("name=" + name);
}

function greetUser() {
    const name = document.getElementById("userName").value
    document.getElementById("resultUser").textContent = name + "，安安您好!";
}

function getUserName() {
    const name = document.getElementById("userName").value
    showMessage(name);
}

function showMessage(name) {
    document.getElementById("resultUser").textContent = name + "，安安您好!";
}

