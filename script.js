let input = document.querySelector("input")

let btn = document.querySelector("button")

let ol = document.querySelector("ol")

btn.addEventListener("click",()=>{

    let inputValue = input.value


    let li = document.createElement("li")

    li.innerText = inputValue

    li.style.color = "red"
    li.style.fontSize = "80px"
    li.style.border = "3px solid black"

    li.setAttribute("class","Active")

    ol.prepend(li)

    li.addEventListener("click",()=>{
        li.remove()
    })
})






