$("h1").css("color","red");
$("h1").addClass("big");
console.log($("h1").hasClass("big"));
console.log($("a").attr("href"));
$("h1").click(function ()
{
    $("h1").css("color","green");
})
$(document).keypress(function(event)
{
    var e1 = event.key
    $("h1").text(e1);
})