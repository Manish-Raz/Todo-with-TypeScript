import './style.css'

interface Todo{
    title:string;
    isCompleted:boolean;
    readonly id: string;
}

const todos:Todo[]=[];

const todosContainer = document.querySelector(".todoContainer") as HTMLDivElement;

const todoInput= document.getElementsByName("title")[0] as HTMLInputElement;
 
const myForm= document.getElementById("myForm") as HTMLFormElement;

myForm.onsubmit= (e:SubmitEvent)=>{
    e.preventDefault(); //when form will be submitted page wont be refreshed


    //making todo and laten push them in the todo array
    const todo:Todo= {
        title:todoInput.value,
        isCompleted:false,
        id: String(Math.random()*1000),
    };

    todos.push(todo);
    todoInput.value="";
    //time to call a func that renders all todos in the page
     renderTodo(todos);
}
//generate func
const generateTodoItem =(title:string, isCompleted:boolean, id:string)=>{
    const todo: HTMLDivElement = document.createElement("div");
    todo.className = "todo";
    //creating a checkbox
    const checkBox:HTMLInputElement = document.createElement("input");
    checkBox.setAttribute("type", "checkbox");
    checkBox.className = "isCompleted";
    checkBox.checked = isCompleted;
    checkBox.onchange=()=>{
        todos.find((item)=>{
            if(item.id === id) item.isCompleted=checkBox.checked; // cheked vayeko id ra first ma banko id same xa vane iscompleted ko value same hos to checkbox checked 
        });

        paragraph.className= checkBox.checked? "textCut": "";
    }

    //creating P for title
    const paragraph: HTMLParagraphElement= document.createElement("p");
     paragraph.innerText=title;
     paragraph.className= isCompleted? "textCut": "";

    //creating delete btn
    const btn:HTMLButtonElement= document.createElement("button");
    btn.innerText= "X";
    btn.className="deleteBtn";
    btn.onclick =()=>{
        deleteTodo(id);
    }

    //now appending all to TODO item
     todo.append(checkBox,paragraph,btn);
     todosContainer.append(todo); //so new created div will be inside todocontainer div of page
}
// //delete todo
const deleteTodo =(id:string)=>{
    const idx= todos.findIndex((item)=> item.id === id); //I don't get this if is coming then why should i do
    todos.splice(idx,1);
    renderTodo(todos);   // all todo will be called now expect the one that is deleted
}

//render todo func
const renderTodo = (todos: Todo[])=>{
    todosContainer.innerText="";
    todos.forEach(item=>{
        generateTodoItem(item.title, item.isCompleted, item.id);
    })
};
