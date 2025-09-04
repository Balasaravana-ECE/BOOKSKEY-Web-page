//selecting overlay,popupbox,popup-btn
var overlay=document.querySelector(".popup-overlay");
var popupbox=document.querySelector(".popup-box");
var popupbutton=document.getElementById("add-popup-btn")

popupbutton.addEventListener("click",function()
    {
    overlay.style.display="block";
    popupbox.style.display="block"

})

// select cancel

var cancelbook=document.getElementById("cancelbook")
cancelbook.addEventListener("click",function(event){
    event.preventDefault()
     overlay.style.display="none";
    popupbox.style.display="none"   
})
//select container ,add,title,aurthor,description
var container=document.querySelector(".container")
var booktitle=document.getElementById("booktitle")
var bookaurthor=document.getElementById("bookaurthor")
var bookdescription=document.getElementById("bookdescription")
var addbook=document.getElementById("addbook")

addbook.addEventListener("click",function(event){
     event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>  <h5>${bookaurthor.value}</h5>
                <p>${bookdescription.value}</p>
                <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    
     overlay.style.display="none";
    popupbox.style.display="none"  

})


function deletebook(event){
    event.target.parentElement.remove()
}

