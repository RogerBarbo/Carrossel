const imgs = document.getElementById("img");
const img = document.querySelectorAll("#img img");

let x = 0;

//se o X for maior que a quantidade de imagens que eu tenho, zera para começar do início 
function carrossel()
{
    x++;
    if(x > img.length - 1)
    {
        x = 0;
    }

    imgs.style.transform = `translateX(${-x * 500}px)`;
}

setInterval(carrossel, 3600);