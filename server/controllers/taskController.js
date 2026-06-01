import Task from "../models/Task.js";

const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);

    }catch(error){
        console.log(error);
        res.status(500).json({message : "Internal server error"});
    }
};


const addTask = async (req, res) => {
    try {
        const {title, completed} = req.body;
        if (!title){
            res.status(400).json({message : "Title field is required!"})
        }
        const newTask = await Task.create({title, completed});
        res.status(201).json({message : "Task created succesfully", newTask})
    }catch(error){
        console.log(error);
        res.status(500).json({message : "internal error"});
    }
};

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message : "Task not found"
            });
        }

        task.completed = !task.completed; // update the collection completed 
        await task.save();
        res.status(200).json({message : "Task updated succesfully!", data : task});

    }catch(error){
        console.log(error);
        res.status(500).json({message : "Internal Error"})
    }
};


const deleteTask = async (req, res) => {
    try {
        // Get task ID
        const { id } = req.params;
        const task = await Task.findById(id);
        // Find task inside the database
        if (!task) {
             return res.status(404).json({
                message : "Task not found"
            });
        }
        // Delete the task
        await Task.findByIdAndDelete(id); // get the ID on the collection and delete, read and write
        res.status(200).json({message : "Task deleted succesfully!"});
        // Return response and success message to front-end

    }catch(error){
        console.log(error);
        res.status(500).json({message : "Internal Error"})
    }
};


export { getAllTasks, addTask, updateTask, deleteTask };