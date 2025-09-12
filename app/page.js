"use client";
import { useState } from "react";
import "./index.css";
import ShortUniqueId from "short-unique-id";

export default function Home() {
  const [state, setState] = useState("All");
  const [todos, setTodos] = useState([]);

  const [inputValue, setInputValue] = useState("");
  const uid = new ShortUniqueId();

  const handleChangeAllButton = () => {
    setState("All");
  };
  const handleChangeActiveButton = () => {
    setState("Active");
  };
  const handleChangeCompletedButton = () => {
    setState("Completed");
  };

  const handleInputValue = (event) => {
    setInputValue(event.target.value);
  };

  const handleAddlButton = () => {
    const uidWithTimeStamp = uid.stamp(32);
    setTodos([
      ...todos,
      { todo: inputValue, status: "Active", id: uidWithTimeStamp },
    ]);

    setInputValue("");
  };

  const filteredTodo = todos.filter((todo) =>
    state == "All" ? true : todo.status == state ? true : false
  );

  const toggleTask = (id) => {
    const updatedTasks = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            status: todo.status === "Active" ? "Completed" : "Active",
          }
        : todo
    );
    setTodos(updatedTasks);
  };
  const clearAll = () => {
    setTodos([]);
  };
  const completedtoo = todos.filter(
    (todo) => todo.status === "Completed"
  ).length;

  // const completeCount = task.filter((task) => task.completed).length;
  console.log("this is state now", state);
  console.log("this is input value", inputValue);
  console.log("this is todos now", todos);

  return (
    <div>
      <div className="button">
        <div className="container">
          <div className="text-edit2">To-Do list</div>

          <div className="input-container">
            <input
              placeholder="Add a new task..."
              className="input"
              onChange={handleInputValue}
              value={inputValue}
            />
            <button className="button-container" onClick={handleAddlButton}>
              Add
            </button>
          </div>
          <div className="filter-container">
            <button
              className="filter-container1"
              onClick={handleChangeAllButton}
              style={{
                backgroundColor: state == "All" ? "#3c82f6" : "#f2f2f2",
                color: state == "All" ? "white" : "black",
              }}
            >
              All
            </button>
            <button
              className="filter-container2"
              onClick={handleChangeActiveButton}
              style={{
                backgroundColor: state == "Active" ? "#3c82f6" : "#f2f2f2",
                color: state == "Active" ? "white" : "black",
              }}
            >
              Active
            </button>
            <button
              className="filter-container3"
              onClick={handleChangeCompletedButton}
              style={{
                backgroundColor: state == "Completed" ? "#3c82f6" : "#f2f2f2",
                color: state == "Completed" ? "white" : "black",
              }}
            >
              Completed
            </button>
          </div>
          {todos.length === 0 && (
            <div className="text-edit">
              <p style={{ fontSize: "14px", color: "#6B7280" }}>
                No tasks yet. Add one above!
              </p>
            </div>
          )}

          <div className="container1">
            <div className="container2">
              {filteredTodo.map((todo) => {
                return (
                  <div className="taskcontainer1" key={todo.id}>
                    <div className="task-item">
                      <input
                        type="checkbox"
                        checked={todo.status === "Completed" ? true : false}
                        onChange={() => toggleTask(todo.id)}
                      ></input>
                      <p
                        style={{
                          textDecoration:
                            todo.status == "Completed"
                              ? "line-through"
                              : "none",
                          fontSize: "14px",
                          fontWeight: "400",
                        }}
                      >
                        {todo.todo}
                      </p>
                    </div>
                    {todo.status == "Completed" && (
                      <button
                        className="Delete-button"
                        onClick={() =>
                          setTodos(
                            todos.filter(
                              (Deletetodo) => Deletetodo.id !== todo.id
                            )
                          )
                        }
                      >
                        Delete
                      </button>
                    )}
                  </div>
                );
              })}

              <hr style={{ color: "#d0cccc" }}></hr>

              <div className="text-container">
                {todos.length !== 0 && (
                  <button className="task-button">
                    {completedtoo} to {todos.length}task completed
                  </button>
                )}
                {todos.length !== 0 && (
                  <button className="clear-button" onClick={clearAll}>
                    Clear completed
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="footer-container">
            <p style={{ fontSize: "12px", color: "#6B7280" }}>Powered by</p>
            <p style={{ fontSize: "12px", color: "#3B73ED" }}>
              Pinecone academy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
