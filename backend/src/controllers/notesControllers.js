import Note from "../Model/Note.js"

export async function getAllNotes(req,res){ //can also go {_, res} since req is not used
    try {
        const notes = await Note.find(); //can sort as well with createAt
        res.status(200).json(notes);
    } catch (error) {
        console.log("Error in getAllNotes", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function getNoteById(req,res){
    try {
        const foundNote = await Note.findById(req.params.id);
        if(!foundNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json(foundNote);
    } catch (error) {
        console.log("Error in getNoteById", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function createNotes(req,res){
    try {
        //need title and content
        const {title, content} = req.body;
        const newNote = new Note({title, content});

        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.log("Error in createAllNotes", error);
        res.status(501).json({message: "Internal Server Error"});
    }
}

export async function updateNotes(req,res){
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});

        if(!updatedNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json(updatedNote);
    } catch (error) {
        console.log("Error in updateNotes", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function deleteNotes(req,res){
    try {
        const foundNote = await Note.findByIdAndDelete(req.params.id);

        if(!foundNote) return res.status(404).json({message: "Note not found"});

        res.json({message: "Note deleted successfully!"})

    } catch (error) {
        console.log("Error in deleteNotes", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}