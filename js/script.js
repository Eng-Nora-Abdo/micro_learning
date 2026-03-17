
var customCheckbox = document.querySelectorAll(".custom-checkbox");

customCheckbox.forEach((label) => {
    label.addEventListener("change", () => {

        customCheckbox.forEach((item) => {
            item.classList.remove("checked")
        })
        label.classList.toggle("checked");
    })

})


var customRadio = document.querySelectorAll(".custom-radio");

customRadio.forEach((radio) => {
    radio.addEventListener("click", () => {
        customRadio.forEach((element) => {
            element.classList.remove("selected")

        })
        radio.classList.toggle("selected")

    })

})


//////////// هنكمل علي دا بكرا عشان مش شغال كويس 
// var inputs = document.querySelectorAll("input");
// console.log(inputs);

// inputs.forEach((input) => {
//     console.log(input);

//     inputs.addEventListener("click", () => {
//         input.forEach((ele) => {
//             ele.classList.remove("checkmark")
//             ele.classList.remove("checkmark-bg")
//         })
//         ele.classList.add("checkmark-bg")
//     })
// })



//////////////////////////////////////////////////////////////////////////////////////////
let bug = document.getElementById("bug");
let searchHidden = document.getElementById("search-hidden");
let bugFix = document.getElementById("bugFix")
let tutorial = document.getElementById("tutorial")
let tutor = document.getElementById("tutor");
let resulAll = document.getElementById("resul-all");
let link1 = bug.querySelector("a");
let link2 = tutor.querySelector("a");
let link3 = resulAll.querySelector("a")


bug.addEventListener("click", () => {
    console.log("hello from bug fix page");
    searchHidden.classList.add("d-none")
    bugFix.classList.remove("d-none")
    bug.classList.add("active")
    tutor.classList.remove("active")
    resulAll.classList.remove("active");
    link1.classList.add("activeText")
    link2.classList.remove("activeText")
    link3.classList.remove("activeText")
})

tutor.addEventListener("click", () => {
    console.log('hello from tutorial');
    searchHidden.classList.add("d-none")
    bugFix.classList.add("d-none")
    tutorial.classList.remove("d-none")
    tutor.classList.add("active")
    bug.classList.remove("active")
    resulAll.classList.remove("active")
    link3.classList.remove("activeText")
    link1.classList.remove("activeText")
    link2.classList.add("activeText")

})


