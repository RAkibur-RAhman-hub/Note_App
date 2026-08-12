import React ,{useState} from 'react'

const NoteOutput = ({newNote, deleteNote}) => {
    const Task = newNote

    
  return (
    <div className=" h-screen w-1/2 p-8 mt-10  gap-5 shrink-0">
        <h1 className='text-4xl font-bold text-gray-500 bg-gray-900 h-15 w-50 rounded-full flex items-center justify-center'>My Notes</h1>
        <div className='flex flex-row gap-5 flex-wrap items-start justify-start mt-5 overflow-auto'>
            {Task.map((elem,idx) => {
                return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
                    <div>
                        <h3 className='leading-tight text-lg font-bold '>{elem.noteTitle} <br /> {elem.noteDate}</h3>
                        <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.noteMessage}</p>
                    </div>
                    <button className='bg-red-500 rounded-4xl text-white px-4 py-2 active:scale-90 flex justify-end' onClick={()=> {deleteNote(idx)}}>Delete</button>
                </div>
            })}
        </div>
    </div>
  )
}

export default NoteOutput
