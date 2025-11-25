import {useEffect, useState} from "react";
import "./App.css";

function App(){

  const [title,setTitle] = useState("");
  const [note,setNote] = useState("");
  const [notes,setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const addNote = () =>{
    if(!title.trim() || !note.trim()) return;

    const newNote = {
      id: Date.now(),
      title,
      note,
    };
    setNotes([...notes,newNote]);
    setTitle("");
    setNote("");
  };
  const deleteNote = (id) =>{
    setNotes(notes.filter((note)=> note.id !== id));
  }

  useEffect(() =>{
    localStorage.setItem("notes", JSON.stringify(notes));
  },[notes]);

 

    return(
    <div className ="container">
      <h1>Notes App</h1>

      <div className="note-input">
        <input 
        type="text" 
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
        <textarea 
        placeholder="Write your note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}>
        </textarea>
        <button onClick={addNote}>Add Note</button>
      </div>
      <div className="notes-list">
         {notes.map((n)=>(
          <div key={n.id} className="note-card">
            <h3>{n.title}</h3>
            <p>{n.note}</p>
            <button onClick={()=>deleteNote(n.id)}>Delete</button>
          </div>
         ))}
      </div>
    </div>
  );
}

export default App;