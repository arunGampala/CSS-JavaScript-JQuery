lenB = document.querySelectorAll(".drum").length;
for(var i=0;i<lenB;i++)
{
    document.querySelectorAll(".drum")[i].addEventListener("click",function ()
{
    var st = this.innerHTML;
    makeSound(st);
    buttonAnimation(st);
})
}

document.addEventListener("keypress",function (event)
{
    makeSound(event.key);
    buttonAnimation(event.key);
})

function makeSound(keyy)
{
    switch (keyy) {
        case "w":
            var aud1 = new Audio("./sounds/tom-1.mp3")
            aud1.play();
            break;
        case "s":
            var aud2 = new Audio("./sounds/tom-2.mp3")
            aud2.play();
            break;
        case "d":
            var aud3 = new Audio("./sounds/tom-3.mp3")
            aud3.play();
            break;
        case "f":
            var aud4 = new Audio("./sounds/tom-4.mp3")
            aud4.play();
            break;
        case "j":
            var aud5 = new Audio("./sounds/snare.mp3")
            aud5.play();
            break;
        case "k":
            var aud6 = new Audio("./sounds/crash.mp3")
            aud6.play();
            break;                    
        case "l":
            var aud7 = new Audio("./sounds/kick-bass.mp3")
            aud7.play();
            break;    
        default:
            console.log(this.innerHTML);
            break;
    }
}

function buttonAnimation(currentKey)
{
    var tag = document.querySelector("."+currentKey);
    tag.classList.add("pressed");
    setTimeout(timeIs,100);
    function timeIs()
    {
        tag.classList.remove("pressed");
    }
}