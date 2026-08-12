import React, {useState, useEffect}  from 'react'
import NoteOutput from './NoteOutput.jsx'


const NoteInput = () => {

    const [ noteTitle, setNoteTitle] = useState("")
    const [ noteMessage, setNoteMessage] = useState("")
    const [ noteDate, setDate] = useState("")
    const [ notes, setNotes] = useState(() =>{
        const savedNotes = localStorage.getItem("notes")
        if (savedNotes) {
            return JSON.parse(savedNotes)
        } else {
            return []
        }
    })

    const newNote = [...notes]

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!noteTitle.trim() && !noteMessage.trim()) return;
        
        newNote.push({noteTitle, noteDate, noteMessage})

        setNotes(newNote)
        setNoteTitle("")
        setDate("")
        setNoteMessage("") 
    }

    const deleteNote = (indexToDelete) => {
    const updatedNotes = notes.filter((_, idx) => idx !== indexToDelete)
    setNotes(updatedNotes)
    }

    return (
    <div className='flex flex-row h-screen w-screen bg-gray-200'>
      <div className= " h-screen w-1/2 p-8 mt-10 flex flex-col  gap-4">

        <div className='bg-gray-500 p-6 rounded-full shadow-md w-50 flex items-center justify-center'>
            <h1 className='text-2xl font-bold text-white bg-transparent '>Add Notes</h1>
        </div>

        <form className='flex flex-col gap-4  rounded-lg shadow-md p-4 bg-gray-100 w-full' onSubmit={(e) => handleSubmit(e)}>

            <input type="text" placeholder="Note title " className='border-4 w-full p-2 outline-none'
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
            /> 
            <input type="date" value={noteDate}  className='border-4 w-full p-2 outline-none' onChange={(e)=> setDate(e.target.value)} />

            <textarea placeholder="Note message" className='border-4 w-full h-30 flex items-start outline-none flex-row font-medium p-2'
                value={noteMessage}
                onChange={(e) => setNoteMessage(e.target.value)}
            />
            <div className='flex flex-row justify-end'>
            <button type="submit" className='bg-emerald-400 rounded-4xl text-white px-4 py-2 w-45 active:scale-90'>Submit</button>
            </div>
        </form>
        </div>
        <NoteOutput newNote = {newNote} deleteNote = {deleteNote} />
    </div>
  )
}

export default NoteInput
