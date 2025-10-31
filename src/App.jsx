import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(title);
    // console.log(details);

    let copyTask = [...task];
    copyTask.push({ title, details });

    setTask(copyTask);
    console.log(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteTask = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx,1)
    // console.log(idx);
    
    

    setTask(copyTask)
  };

  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        action=""
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="flex items-start gap-4 flex-col p-10 lg:w-1/2"
      >
        <h1 className="text-2xl font-bold">Add Notes</h1>

        <input
          className="px-5 w-full py-2 border-2 rounded outline-none"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          className="px-5 w-full h-30 py-2 border-2 rounded outline-none"
          type="text"
          placeholder="Enter Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="bg-white w-full text-black px-5 py-2 rounded outline-none active:bg-gray-400">
          Add Note
        </button>
      </form>

      <div className="p-10 lg:w-1/2 lg:border-l-2 ">
        <h1 className="text-2xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap gap-5 mt-5 h-full overflow-auto items-start justify-start ">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-start relative h-50 w-40  bg-white rounded-2xl p-4 text-black"
              >
                <div>
                  <h3 className="text-xl font-bold leading-tight">
                    {elem.title}
                  </h3>
                  <p className="leading-tight text-gray-600 mt-3 text-sm">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteTask(idx);
                  }}
                  className="w-full active:scale-95 bg-red-500 text-white rounded p-1"
                >
                  Delete Note
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
