import { useForm } from "react-hook-form";
function AddTaskForm({ addTask }) {
  const {
    register,
    handleSubmit,
     reset,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    addTask(data);
    reset();
  };

  return (
    <div className="form-box">
      <h2>Add Task</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Task Title"{...register("title", {required: "Title is required", minLength: {value: 3, message: "Minimum 3 characters required"}})} />
        {errors.title && <p style={{color:"red"}}>{errors.title.message}</p>}

        <select {...register("priority", { required: "Select priority" })} >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        {errors.priority && <p style={{color:"red"}}>{errors.priority.message}</p>}

        <button className="add-btn">Add Task</button>
      </form>
    </div>
  );
}
export default AddTaskForm; 