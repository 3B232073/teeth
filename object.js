var user = 
{ 
    name: 'Q存', 
    age: '18' ,
    showMsg:function()
    {
        alert("Hi, 我是，" + this.name +　",今年" + this.age + "歲");
    }
};
document.getElementById("name").Placeholder = user.name;
document.getElementById("age").Placeholder = user.age;

document.getElementById("user").innerHTML = user.name + "<br>" + user.age + "歲<br>";

var score = 
{
    Chinese:90,
    English:99,
    Math:100,
    showMsg:function()
    {
        alert("國文" + this.Chinese + "、英文" +this.English + "、數學" + this.Math);
    }
}

//alert(user.name + user.age);