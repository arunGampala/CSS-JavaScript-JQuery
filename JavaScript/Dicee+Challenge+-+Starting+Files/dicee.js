if (performance.getEntriesByType("navigation")[0].type === "reload") {
 var ran1 = Math.random()*6;
 ran1 = Math.floor(ran1)+1;
 var ran2 = Math.random()*6;
 ran2 = Math.floor(ran2)+1;
    if(ran1==1)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice1.png");
    }
    else if(ran1==2)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice2.png");
    }
    else if(ran1==3)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice3.png");
    }
    else if(ran1==4)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice4.png");
    }
    else if(ran1==5)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice5.png");
    }
    else if(ran1==6)
    {
        document.querySelector(".dice .img1").setAttribute("src","./images/dice6.png");
    }

    if(ran2==1)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice1.png");
    }
    else if(ran2==2)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice2.png");
    }
    else if(ran2==3)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice3.png");
    }
    else if(ran2==4)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice4.png");
    }
    else if(ran2==5)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice5.png");
    }
    else if(ran2==6)
    {
        document.querySelector(".dice .img2").setAttribute("src","./images/dice6.png");
    }
    if(ran1>ran2)
    {
        document.querySelector("h1").innerHTML='<img class="flag" src="./images/flag.jpeg"><h1 style="display:inline;">Player 1 wins!</h1>';
    }
    if(ran2>ran1)
    {
        document.querySelector("h1").innerHTML='<h1 style="display:inline;">Player 2 wins!</h1><img class="flag" src="./images/flag.jpeg">' ;
    }
    if(ran2==ran1)
    {
        document.querySelector("h1").innerHTML="Draw!" ;
    }
}



