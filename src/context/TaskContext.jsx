import { createContext, useState, useEffect, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";

// Initial Todo
const initialTodo = [
  { id: uuidv4(), title: "قراءة كتاب", text: "الانجاز قبل نهاية الشهر", Done: false },
  { id: uuidv4(), title: "فهم تفاصيل ال Async و ال Await", text: "الانجاز قبل نهاية الشهر", Done: false }
];

export const CreateItem = createContext();

export const TaskContextProvider = ({ children }) => {
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [taskInput, settaskInput] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : initialTodo;
  });
  const [editingTask, setEditingTask] = useState(null);
  const [activeFilter, setactiveFilter] = useState("");
  const [modelshow, setmodelshow] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [popap, setpopap] = useState({ show: false, message: "" });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(taskInput));
  }, [taskInput]);

  // Functions
  function handleSaveEdit() {
    settaskInput(taskInput.map(item => item.id === editingTask.id ? editingTask : item));
    setEditingTask(null);
    setmodelshow(false);
  }

  function handelmodel(event) { setmodelshow(event); }
  function setTaskTodelete(id) { setTaskToDelete(id); }
  function HandelModelDelete(event) { setShowDeleteModal(event); }
  function handelnewtask(title){
    if(title.trim() === "") return;
    settaskInput([...taskInput, { id: uuidv4(), title, text: "", Done: false }]);
  }
  function HandelButtonDelete(itemid){
    settaskInput(taskInput.filter(item => item.id !== itemid));
  }
  function Donebutton(id){
    settaskInput(taskInput.map(task => task.id === id ? { ...task, Done: !task.Done } : task));
  }
  function Setpopap(text, show){
    setpopap({ show, message: text });
    setTimeout(() => setpopap(prev => ({ ...prev, show: false })), 3000);
  }

  const show = useMemo(() => {
    if(activeFilter === "unfinished") return taskInput.filter(task => !task.Done);
    if(activeFilter === "finished") return taskInput.filter(task => task.Done);
    return taskInput;
  }, [activeFilter, taskInput]);

  return (
    <CreateItem.Provider value={{
      taskInput,
      editingTask,
      setEditingTask,
      taskToDelete,
      setTaskTodelete,
      show,
      handleSaveEdit,
      HandelButtonDelete,
      Donebutton,
      Setpopap,
      handelmodel,
      HandelModelDelete,
      activeFilter,
      setactiveFilter,
      handelnewtask,
      modelshow,
      showDeleteModal,
      popap
    }}>
      {children}
    </CreateItem.Provider>
  );
};
