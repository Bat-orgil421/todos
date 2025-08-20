const container = document.getElementById("con");
container.className = "con";

const text = document.createElement("p");
const note = document.createTextNode("To-Do list");

text.appendChild(note);
text.className = "ttl";

document.getElementById("con").appendChild(text);

const inputcon = document.createElement("div");
inputcon.className = "incon";

const input = document.createElement("input");
input.className = "input";

inputcon.appendChild(input);
container.appendChild(inputcon);

const addbutton = document.createElement("div");
const buttontext = document.createTextNode("Add");
addbutton.appendChild(buttontext);
inputcon.appendChild(addbutton);

addbutton.className = "addb";

const taskcon = document.createElement("div");
container.appendChild(taskcon);
taskcon.className = "taskcon";

let totaltaskcount = 0;
let comtaskcount = 0;
const totalcontainer = document.createElement("div");
container.appendChild(totalcontainer);
totalcontainer.className = "totalcontainer";

const totalcon = document.createElement("div");
const totaltext = document.createTextNode(
  `${totaltaskcount} of ${comtaskcount} tasks completed`
);
totalcon.appendChild(totaltext);
totalcontainer.appendChild(totalcon);
totalcon.className = "totalcon";

const deletecom = document.createElement("div");
const deleteetext = document.createTextNode("Delete");
deletecom.appendChild(deleteetext);
totalcontainer.appendChild(deletecom);
deletecom.className = "deletecom";

deletecom.addEventListener("click", () => {
  console.log("delete clicked");

  const delcomtask = document.querySelectorAll(".completed_item");
  for (let i = 0; delcomtask.length > i; i++) {
    taskcon.removeChild(delcomtask[i]);
  }
});

const click = () => {
  const value = input.value;

  if (value === "") return;

  const item = document.createElement("div");
  item.className = "item";

  const tasktext = document.createElement("div");
  const commark = document.createElement("button");
  commark.className = "task_text";

  const comicon = document.createTextNode("✓");
  commark.appendChild(comicon);
  item.appendChild(commark);
  comicon.className = "comicon";

  commark.addEventListener("click", () => {
    tasktext.classList.toggle("completed");
    item.classList.toggle("completed_item");
    calculateCount();
  });
  const title = document.createTextNode(value);
  tasktext.appendChild(title);
  item.appendChild(tasktext);
  taskcon.appendChild(item);

  const deletemark = document.createElement("button");
  const deleteicon = document.createTextNode("🗑️");
  deletemark.className = "del";
  deletemark.appendChild(deleteicon);
  item.appendChild(deletemark);

  deletemark.addEventListener("click", () => {
    taskcon.removeChild(item);

    calculateCount();
  });

  input.value = "";
  calculateCount();
};

const calculateCount = () => {
  totaltaskcount = taskcon.childNodes.length;
  comtaskcount = document.querySelectorAll(".completed").length;

  totalcon.innerHTML = `${comtaskcount} of ${totaltaskcount} tasks completed`;
};

addbutton.addEventListener("click", click);