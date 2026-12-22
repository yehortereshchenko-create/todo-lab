let inputTask = document.getElementById("inputTask");
let addTask = document.getElementById("addTask");
let clearList = document.getElementById("clearList");
let list = document.getElementById("list");
let error = document.getElementById("error");
let empty = document.getElementById("empty");

let allEl = document.getElementById("all");
let doneEl = document.getElementById("done");
let notDoneEl = document.getElementById("notDone");

let allCount = 0;
let doneCount = 0;

addTask.onclick = function() {
    let text = inputTask.value.trim();

    if (text === "") {
        error.textContent = "Помилка! Введіть завдання.";
        return;
    }

    error.textContent = "";
    empty.style.display = "none";

    let li = document.createElement("li");

    let check = document.createElement("input");
    check.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = " " + text + " ";

    let del = document.createElement("button");
    del.textContent = "Видалити";

    let isDone = false;

    check.onclick = function() {
        if (check.checked) {
            span.className = "doneText";
            li.className = "doneBox";
            doneCount = doneCount + 1;
            isDone = true;
        } else {
            span.className = "";
            li.className = "";
            doneCount = doneCount - 1;
            isDone = false;
        }
        doneEl.textContent = doneCount;
        notDoneEl.textContent = allCount - doneCount;
    };

    del.onclick = function() {
        list.removeChild(li);
        allCount = allCount - 1;
        if (isDone) {
            doneCount = doneCount - 1;
        }
        allEl.textContent = allCount;
        doneEl.textContent = doneCount;
        notDoneEl.textContent = allCount - doneCount;

        if (allCount === 0) {
            empty.style.display = "block";
        }
    };

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);

    allCount = allCount + 1;
    allEl.textContent = allCount;
    notDoneEl.textContent = allCount - doneCount;

    inputTask.value = "";
};

clearList.onclick = function() {
    list.innerHTML = "";
    allCount = 0;
    doneCount = 0;
    allEl.textContent = 0;
    doneEl.textContent = 0;
    notDoneEl.textContent = 0;
    empty.style.display = "block";
    error.textContent = "";
};