//select the addbutton  overlay popup
var addbutton=document.querySelector(".addbutton")
var popup=document.querySelector(".popup")
var overlay=document.querySelector(".overlay")
addbutton.addEventListener("click",function(){
    popup.style.display="block"
    overlay.style.display="block"
})
var cancel=document.getElementById("cancel-book")
cancel.addEventListener("click",function(event){
    event.preventDefault()
    popup.style.display="none"
    overlay.style.display="none"

})
  

// selecting add-book  container book-name-input  book-author-input  description-input
var addbook=document.getElementById("add-book")
var container=document.querySelector(".container")
var bookname=document.getElementById("book-name-input")
var bookauthor=document.getElementById("book-author-input")
var bookdescription=document.getElementById("description-input")
addbook.addEventListener("click",function(event){
event.preventDefault()
var div=document.createElement("div")
div.setAttribute("class","bookcontainer")
div.innerHTML=`<h1>${bookname.value}</h1>
<h3>${bookauthor.value}</h3>
<p>${bookdescription.value}</p>
<button onclick="deletebook(event)" >delete</button>`
popup.style.display="none"
    overlay.style.display="none"

container.append(div)

})
function deletebook(event)
{
    event.target.parentElement.remove()
}