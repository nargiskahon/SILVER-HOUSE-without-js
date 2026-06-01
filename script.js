

let headerTitle = document.querySelector(".header-content")

// headerTitle.innerHTML = "Welcome! <span style='color: red'>students</span>"

// headerTitle.textContent = "Welcome to uor website!"

headerTitle.addEventListener( "mouseleave", function() {
    headerTitle.textContent = "Hush kelibsiz!";
    headerTitle.style.color = "blue";
} )

// function salomber() {
//     console.log("Salom, dunyo")
// }
//
// salomber();

let korsatkichliFunksiya = () => {
    console.log("something")
}

korsatkichliFunksiya();