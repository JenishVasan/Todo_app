let storage = []

const home =(req, res) => {
    res.render('index', { todo: storage, editTodo: null });
}

const add = (req, res) => {
    const { id, task } = req.body
    if (!task || task.trim() === "") return res.redirect('/');
    if (id) {
        const index = storage.findIndex(e => e.id == id);
        if (index !== -1) storage[index].td = task.trim();
    } 
    else {
        storage.push({
            id: Math.floor(Math.random() * 100),
            td: task.trim()
        });
    }
    res.redirect('/');
}

const edit = (req, res) => {
    const id = req.params.id;
    const editTodo = storage.find(t => t.id == id);

    res.render("index", { todo: storage, editTodo });

}


const del = (req, res) => {
    const { id } = req.params;
    storage = storage.filter(e => e.id != id);
    res.redirect('/');
}

module.exports = { home , add ,edit  ,del}
