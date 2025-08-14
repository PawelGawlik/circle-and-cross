const APP = {
    scoreArrays: {
        r1: [],
        r2: [],
        r3: [],
        c1: [],
        c2: [],
        c3: [],
        l1: [],
        i1: []
    },
    gameArea: {
        row1: new Array(3).fill(""),
        row2: new Array(3).fill(""),
        row3: new Array(3).fill("")
    },
    divClickNumber: 0,
    computerOptionEnd: false,
    computerOption: false,
    end: false,
    secondTie: true,
    secondClick: false,
    secondButtonClick: false,
    divs: document.querySelectorAll(".container>div"),
    divs2: document.querySelectorAll(".container>div>div"),
    input: document.querySelector("input"),
    buttons: document.querySelectorAll("button"),
    handleClickButton(param1, param2) {
        param1.onclick = () => {
            if(this.secondButtonClick){
                return;
            }
            this.input.value = param2;
            this.secondButtonClick = true;
        }
        if(param1 === this.buttons[2]){
            param1.onclick = () => {
                if(this.secondButtonClick){
                    return;
                }
                this.secondButtonClick = true;
                this.computerStart(param2);
            }
        }
    },
    gameSettings(param1, param2) {
        const arr = param1.className.split("_");
        arr.forEach((el) => {
            this.scoreArrays[el].push(param2);
        })
        const arr2 = [...arr[0]];
        const arr3 = [...arr[1]];
        const num = parseInt(arr2[1]);
        const num2 = parseInt(arr3[1]);
        this.gameArea[`row${num}`][`${num2 - 1}`] = param2;
    },
    handleClickDiv(param, param2) {
        if(param2){
            return;
        }
        this.secondClick = true;
        const bool = this.gameEnd(this.input.value, "you");
        if(bool || this.computerOptionEnd || this.end){
            return;
        }
        this.divClickNumber++;
        this.gameSettings(param, this.input.value);
        const answer = (param) => {
            if(this.divClickNumber < 5){
                setTimeout(() => {
                    if(param === "circle"){
                        this.answer("cross");
                    }else{
                        this.answer("circle");
                    }
                }, 2000);
            }else{
                this.gameEnd("tie");
            }
        }
        let bool2;
        switch (this.input.value) {
            case "circle":
                param.children[0].classList.remove("hidden");
                bool2 = this.gameEnd(this.input.value, "you");
                if(!bool2){
                    answer("circle");
                }
                break;
            case "cross":
                param.children[1].classList.remove("hidden");
                bool2 = this.gameEnd(this.input.value, "you");
                if(!bool2){
                    answer("cross");
                }
                break;
            default:
                alert("Wybierz jedną z opcji!");
                this.divClickNumber = 0;
        }
        if(this.divClickNumber === 4 && this.computerOption){
            this.computerOptionEnd = true;
            this.input.value === "cross" ? this.input.value = "circle" : this.input.value = "cross";
        }
    },
    randomLevel(param) {
        const randomFun = (param) => {
            const index = Math.floor(Math.random() * param.length);
            const value =  param[index];
            const newArr = param.filter((el, index) => {
                return index != value;
            })
            return { value, newArr };
        }
        const row = Math.floor(Math.random() * 3) + 1;
        let obj;
        switch(row) {
            case 1:
                obj = randomFun(param.row1);
                break;
            case 2: 
                obj = randomFun(param.row2);
                break;
            case 3: 
                obj = randomFun(param.row3);
        }
        const column = obj.value;
        const value = this.gameArea[`row${row}`][column];
        return {
            value, row, column, obj
        };
    },
    fieldChoice(param, param2) {
        const {value, row, column, obj} = this.randomLevel(param2);
        if(value === ""){
            const div = [...this.divs].find((el) => {
                const str = `r${row}_c${column + 1}`;    
                const reg = new RegExp(str);
                return reg.test(el.className);
            })
            this.gameSettings(div, param);
            return div;
        }else{
            param2[`row${row}`] = obj.newArr;
            const div = this.fieldChoice(param, param2);
            return div;
        }
    },
    answer(param1) {
        const rowObj = {
            row1: [0, 1, 2],
            row2: [0, 1, 2],
            row3: [0, 1, 2]
        }
        const field = this.fieldChoice(param1, rowObj);
        if(param1 === "circle"){
            field.children[0].classList.remove("hidden");
        }else{
            field.children[1].classList.remove("hidden");
        }
        this.gameEnd(param1, "computer");
        this.secondClick = false;
    },
    gameEnd(param, param2) {
        for (const key in this.scoreArrays){
            const bool = this.scoreArrays[key].every((el) => {
                return el === param;
            })
            if(this.scoreArrays[key].length === 3 && bool){
                if(!this.end){ 
                    param2 === "computer" ? this.handleScore("PRZEGRANA") : this.handleScore("WYGRANA");
                    this.end = true;
                }
                return true;
            }
        }
        if(param === "tie" || (this.computerOptionEnd && this.secondTie)){
            this.handleScore("REMIS");
            this.secondTie = false;
            this.end = true;
        }
        return this.end;
    },
    randomSign() {
        const signArr = ["cross", "circle"];
        const number = Math.floor(Math.random() * 2);
        return signArr[number];
    },
    computerStart(param) {
        this.secondClick = true;
        setTimeout( () => {
            this.answer(param);
        }, 2000)
        param === "circle" ? this.input.value = "cross" : this.input.value = "circle";
        this.computerOption = true;
    },
    handleScore(param) {
        const div = document.createElement("div");
        div.innerText = `${param}`;
        div.classList.add("score");
        document.body.appendChild(div);
    }
}

APP.divs2.forEach((el) => {
    el.classList.add("hidden");
})
APP.divs.forEach((el) => {
    el.onclick = () => {
        APP.handleClickDiv(el, APP.secondClick);
    }
})
APP.handleClickButton(APP.buttons[0], "circle");
APP.handleClickButton(APP.buttons[1], "cross");
APP.handleClickButton(APP.buttons[2], APP.randomSign());