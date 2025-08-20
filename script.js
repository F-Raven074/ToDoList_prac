// 在网页打开的时候跳出一个提示框
// {/* <script>alert("Hello!");</script>;  

// let age = 25;
// console.log(age);

// let cloth = 300;
// let trouser = 700;
// let discount = 0.8;
// let total = (cloth + trouser) * discount;


// let sentence = `A costumer spent ${total} dollars, cloth worth ${cloth} dollars, trouser worth ${trouser} dollars, discount is ${discount} `;
// console.log(sentence); */}

// let scores = [97,98,78,86,58,36,97,56,78,89,67,90,75];
// console.log(scores.indexOf(75));
console.log("Hello, ToDo List loaded!");
const taskColumn = document.querySelector(".taskColumn");
const list = document.querySelector(".list");
const button = document.querySelector(".button");

function newTask(){
    if (taskColumn.value === "") {
        return; //如果文字框里是空白的 不要执行这个function 用return直接中断 
    }
    const task = document.createElement("li") //插入新的HTML标签li
    //一次插入一大段html内容
    task.innerHTML = `
        <input type="checkbox" class="checkbox">
        <label> ${taskColumn.value}</label>
        <button class="bin">🗑️</button>
    `
    const bin = task.querySelector(".bin");
    const checkbox = task.querySelector(".checkbox");

    bin.addEventListener("click", function(){
        task.remove();
    });

    checkbox.addEventListener("change", function(){
        if (checkbox.checked){
            task.style.textDecoration = "line-through"; //划掉被勾选的内容
            task.style.color = "#999"; //被勾选掉的内容改成灰色 
            list.append(task); //移到整个list底部
        } else {
            task.style.textDecoration = "none";
            task.style.color = ""; // 还原文字颜色
            list.prepend(task);// 把task挪回去
        }
    })

    //把用户输入的内容放进清单列表里
    list.append(task);
    taskColumn.value = ""
}

button.addEventListener("click",newTask);

taskColumn.addEventListener("keyup", function(e){ //按下按键后触发
    //调取用户按下enter后的内容
    if (e.key === "Enter") {
        newTask();

    }

})
console.log(taskColumn.textContent); 