let food = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        calories: 500,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    },

    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        calories: 650,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    },

    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amount: 0,
        calories: 900,
        get calcSum() {
            return this.price * this.amount;
        },
        get calcKall() {
            return this.amount * this.calories;
        }
    }
}


let mainProductBtn = [...document.querySelectorAll(".main__product-btn")]



for (let i = 0; i < mainProductBtn.length; i++) {
    mainProductBtn[i].addEventListener("click", () => {
        prepare(mainProductBtn[i])

    })
}

const prepare = (item) => {
    let parent = item.closest(".main__product")
    let parentId = parent.getAttribute("id")
    let num = parent.querySelector(".main__product-num")
    let price = parent.querySelector(".main__product-price")
    let kcall = parent.querySelector(".main__product-kcall")
    let sym = item.getAttribute("data-symbol")
    let count = food[parentId].amount
    console.log(sym);

    if (sym == "+") {
        count++
    } else if (sym == "-" && count > 0) {
        count--
    }

    food[parentId].amount = count
    num.textContent = count

    price.textContent = `${food[parentId].calcSum} sum`
    kcall.textContent = `${food[parentId].calcKall} calories`
}

let mainProductInfo = [...document.querySelectorAll(".main__product-info")]
let mainProductImg = [...document.querySelectorAll(".main__product-img")]
let imgburger = document.querySelector(".imgburger")
let view = document.querySelector(".view")
let viewClose = document.querySelector(".view__close")


for (let i = 0; i < mainProductInfo.length; i++) {

    mainProductInfo[i].addEventListener("click", () => {
        let src = mainProductImg[i].getAttribute("src")
        imgburger.removeAttribute("src")
        imgburger.setAttribute("src", src)
        view.classList.add("active")



    })
}

viewClose.addEventListener("click", () => {
    view.classList.remove("active")
})

view.addEventListener("click", (evt) => {
    if (evt.target == evt.currentTarget) {
        view.classList.remove("active")
    }

})

let receipt = document.querySelector(".receipt")
let receiptWindow = document.querySelector(".receipt__window")
let receiptWindowOut = document.querySelector(".receipt__window-out")
let receiptWindowBtn = document.querySelector(".receipt__window-btn")
let addCart = document.querySelector(".addCart")

addCart.addEventListener("click", () => {
    receipt.style.display = "block"

    setTimeout(() => {
        receipt.style.opacity = 1
    }, 100);


    let menu = `Your Cart \n \n`

    let totalPraice = 0
    let totalKcall = 0

    for (const key in food) {
        if (food[key].amount) {
            menu = menu + `${food[key].name} ${food[key].amount}X ${food[key].price} = ${food[key].calcSum}\n`

            totalPraice += food[key].calcSum
            totalKcall += food[key].calcKall

        }

    }

    receiptWindowOut.innerHTML = `${menu} \n\n totalPraice: ${totalPraice} \n totalKcall: ${totalKcall}`

})

receipt.addEventListener("click", (evt) => {

    if (evt.target == evt.currentTarget) {
        receipt.style.display = "none"

        setTimeout(() => {
            receipt.style.opacity = 0
        }, 100);
    }

})

receiptWindowBtn.addEventListener("click", () => {
    location = "https://payme.uz/"
})