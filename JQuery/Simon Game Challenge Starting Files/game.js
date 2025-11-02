var level =1;
var ran;
var arr = [];
var arrr = [];
var started = false;
$(document).keypress(function()
{
    if(!started)
    {
        started = true;
        $("h1").text("Level "+ level);
    ran = Math.random();
    ran = ran*4;
    ran = Math.floor(ran);
    lightBlink(ran);
    makeSound(ran);
    var ele = document.querySelectorAll(".btn")[ran];
    var col = $(ele).attr("id");
    arr.push(col);
    }
    
});
function makeSound(ra)
{
    switch (ra) {
        case 0:
            var aud0 = new Audio("./sounds/green.mp3");
            aud0.play();
            break;
        case 1:
            var aud1 = new Audio("./sounds/red.mp3");
            aud1.play();
            break;
        case 2:
            var aud2 = new Audio("./sounds/yellow.mp3");
            aud2.play();
            break;
        case 3:
            var aud3 = new Audio("./sounds/blue.mp3");
            aud3.play();
            break;            
        default:
            console.log("audio error");
            break;
    }
}

function lightBlink(ra)
{
    var queryIs = document.querySelectorAll(".btn")[ra];
    $(queryIs).addClass("pressed");
    setTimeout(function ()
{
    $(queryIs).removeClass("pressed");
},100);
}

$(".btn").click(function (eve)
{
var col = $(this).attr("id");
arrr.push(col);
console.log(arrr);
var ind = $(".btn").index(this);
makeSound(ind);
lightBlink(ind);
check();
});

function check()
{
    var len = (arrr.length)-1;
    if(arr[len]==arrr[len])
    {
        console.log("so far correct");

        if(arr.length === arrr.length)
        {
            setTimeout(function()
    {
        nextLevel();
    },1000)

        }
        
    }
    else{
        console.log("START OVER");
        startOver();
    }
}

function nextLevel()
{
    arrr = [];
    level++;
    $("h1").text("Level "+ level);
    ran = Math.random();
    ran = ran*4;
    ran = Math.floor(ran);
    lightBlink(ran);
    makeSound(ran);
    var ele = document.querySelectorAll(".btn")[ran];
    var col = $(ele).attr("id");
    arr.push(col);
}
function startOver()
{
    level = 1;
    arr = [];
    arrr = [];
    started = false;
    $("h1").text("you failed,press any key to start");
}
