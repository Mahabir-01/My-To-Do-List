import { useState } from "react";

function Aboutpage() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

   
  const handleSubmit = () => {
    if (!title || !date) {
      alert("Title and Date are required");
      return;
    }

    if (editIndex !== null) {
       
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = { title, date, description };
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
       
      setTasks([...tasks, { title, date, description }]);
    }

    setTitle("");
    setDate("");
    setDescription("");
  };

   
  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  
  const handleEdit = (task, index) => {
    setTitle(task.title);
    setDate(task.date);
    setDescription(task.description);
    setEditIndex(index);
  };

   
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-image min-h-screen flex justify-center gap-10 p-20">

      
      <div className="w-[70%] bg-white p-5 rounded-xl shadow">

       
        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full mb-4 px-3 py-2 border rounded-md focus:ring-2 focus:ring-rose-500"
        />

        
        <div className="space-y-3">
          {filteredTasks.length === 0 && (
            <p className="text-gray-400 text-center">No tasks found</p>
          )}

          {filteredTasks.map((task, index) => (
            <div
              key={index}
              className="border p-3 rounded-md bg-gray-50"
            >
              <h3 className="font-bold text-lg">{task.title}</h3>
              <p className="text-sm text-gray-500">{task.date}</p>
              <p className="text-gray-700">{task.description}</p>

              
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => handleEdit(task, index)}
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      <div className="w-[70%] bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-5">
          {editIndex !== null ? "Edit Task" : "Add Task"}
        </h2>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 px-3 py-2 border rounded-md focus:ring-2 focus:ring-rose-500"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full mb-3 px-3 py-2 border rounded-md focus:ring-2 focus:ring-rose-500"
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          className="w-full mb-4 px-3 py-2 border rounded-md resize-none focus:ring-2 focus:ring-rose-500"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-rose-600 text-white py-2 rounded-md font-semibold hover:bg-rose-700 transition"
        >
          {editIndex !== null ? "Update Task" : "Submit"}
        </button>

      </div>
    </div>
  );
}

export default Aboutpage;

