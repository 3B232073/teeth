document.getElementById("Button").onclick = function() //當畫面上 id=Button 的按鈕被點擊時，執行 { } 內的程式。
{
    const btn = document.createElement("button"); //建立 button 元素
    btn.textContent = "動態按鈕"; //設定按鈕的文字
    document.getElementById("container").appendChild(btn); //找到 id="container" 的區域，把按鈕放進去
}