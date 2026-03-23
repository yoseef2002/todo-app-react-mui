import { useContext } from 'react';
import './App.css';
import TasksControl from './TaskControls';
import Container from '@mui/material/Container';
import { TaskContextProvider, CreateItem } from './context/TaskContext';
import InputAddItem from './AddTaskForm';
import TasksFilter from './FilterControls';
import EditingTasks from './editingTask';
import Deletemodel from './DeleteModel';
import PopapAlirt from './Popap';

function AppContent() {
  const {
    show,
    handelnewtask,
    handelmodel,
    modelshow,
    showDeleteModal,
    popap,
    activeFilter,
    setactiveFilter,
    HandelButtonDelete
  } = useContext(CreateItem);

  const newtask = show.map(task => (
    <div key={task.id} className={`tasks ${task.Done ? "done" : ""}`}>
      <div className='control'>
        <TasksControl onDelete={() => HandelButtonDelete(task.id)} onShow={handelmodel} task={task} />
      </div>
      <div className='text'>
        <h3>{task.title}</h3>
        <p>{task.text}</p>
      </div>
    </div>
  ));

  function handelTasksFilter(value){
    setactiveFilter(value);
  }

  return (
    <div className='contenir'>
      <h1>مهامي</h1>
      <div className='control-tasks'>
        <TasksFilter activeFilter={activeFilter} onChange={handelTasksFilter} />
      </div>
      {newtask}
      <form onSubmit={e => e.preventDefault()}>
        <InputAddItem onAdd={handelnewtask} />
      </form>
      <EditingTasks className={modelshow ? "show" : ""} />
      <Deletemodel className={showDeleteModal ? "show" : ""} />
      <PopapAlirt className={popap.show ? "show" : ""} popap={popap} />
    </div>
  );
}

function App() {
  return (
    <Container maxWidth="sm">
      <TaskContextProvider>
        <AppContent />
      </TaskContextProvider>
    </Container>
  );
}

export default App;
