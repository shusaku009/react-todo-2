import { useState } from "react";
import "./App.css";

function App() {
  const [incompleteTodos, setIncompleteTodos] = useState([
    "TODOです1",
    "TODOです2",
  ]);

  return (
    <>
      <div className="container">
        <div className="todoWrapper">
          <input
            id="add-text"
            className="input-area"
            type="text"
            name="name"
            placeholder="タスクを入力してください"
          />
          <button id="add-button" type="button">
            追加
          </button>
        </div>
        <div className="taskListWrapper">
          <p>未完了のTODO</p>
          <ul>
            {incompleteTodos.map((incompleteTodo: string) => (
              <li>
                <div className="taskButtonFlex">
                  <p>{incompleteTodo}</p>
                  <button id="complete-button" type="button">
                    完了
                  </button>
                  <button id="complete-button" type="button">
                    削除
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="taskListWrapper">
          <p>完了のTODO</p>
          <div className="taskButtonFlex">
            <ul>
              <li>TODOでした</li>
            </ul>
            <button id="return-button" type="button">
              戻す
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
