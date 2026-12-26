import { useState } from 'react';
import type { User } from '../../interface/interfaces'
import { formatNoteTime } from '../../utils/format-note-time';
import editepng from "../../img/edite.png"
import trash from "../../img/trash-can.png"
import './note-page.css'
import { requestDeleteNote } from '../../api/notes/delete-note';
import { requestEditNote } from '../../api/notes/edit-note';
import { UpadateNotes } from '../../hooks/notes.updates';
import { useNavigate } from 'react-router-dom';

interface Props{
    user: User;
    setUser: (value: User | null) => void;
}

export function NotesPage({user, setUser}:Props){
    const [index, setIndex] = useState<number>(0)
    const [isReadOnly, setIsReadOnly] = useState<boolean>(true)
    const [error, setError] = useState<string>('')
    const navigate = useNavigate()

    return(
        <div className="notes-page">
            <section className="notes-list">
                <button onClick={()=>{navigate('/makenote')}}>Сделать заметку</button>
                {user.note.length > 0 ? user.note.toSorted(({notedate: a},{notedate: b})=> new Date(b).getTime() - new Date(a).getTime()).map((note)=>{
                    const i = user.note.findIndex((prev)=> prev.id === note.id)
                    return(
                        <button key={note.id} aria-pressed={i === index}
                        onClick={()=>{
                            setIndex(i)
                        }}
                        >
                            <div>
                                <label>{note.value.title.length >= 20 ? `${note.value.title.slice(0, 20)}...` : note.value.title}</label>
                                <p>{note.value.text.length >= 20 ? `${note.value.text.slice(0, 20)}...` : note.value.text}</p>
                                <p>{formatNoteTime(note.notedate)}</p>
                            </div>
                        </button>
                    )
                }) : <h2>Пока заметок нет</h2>}
            </section>
            <section className="note-detail">
                <h1>Ваши заметки</h1>
                {user.note[index] && <div>
                    <div>
                        <input aria-label="Имя заметки" value={user.note[index].value.name} onChange={(e)=>{
                            const updatedname = [...user.note]
                            updatedname[index].value.name = e.target.value
                            setUser(
                                {
                                    ...user,
                                    note: updatedname,
                                }
                            )
                        }} readOnly={isReadOnly} />
                        <button><img src={editepng} alt='edite' onClick={()=>{setIsReadOnly(!isReadOnly)}}></img></button>
                        <button><img src={trash} alt='delete' onClick={async ()=>{
                            const request = await requestDeleteNote(user.note[index].id)
                            if(request.status){
                                const updatednote = [...user.note]
                                updatednote.splice(index, 1)
                                setUser(
                                    {
                                        ...user,
                                        note: updatednote
                                    }
                                )
                            }else{
                                setError(String(request.reason))
                            }
                        }}></img></button>
                    </div>
                    <input aria-label="Заголовок" value={user.note[index].value.title} onChange={(e)=>{
                        const updatedtitle = [...user.note]
                        updatedtitle[index].value.title = e.target.value
                        setUser(
                            {
                                ...user,
                                note: updatedtitle,
                            }
                        )
                    }} readOnly={isReadOnly} />
                    <textarea aria-label="Текст заметки" value={user.note[index].value.text} onChange={(e)=>{
                        const updatedtext = [...user.note]
                        updatedtext[index].value.text = e.target.value
                        setUser(
                            {
                                ...user,
                                note: updatedtext,
                            }
                        )
                    }} readOnly={isReadOnly} />
                    {!isReadOnly ? <button onClick={async () => {
                        const reqest = await requestEditNote({title: user.note[index].value.title, text: user.note[index].value.text, name: user.note[index].value.name}, user.note[index].id)
                        if(reqest.status){
                            UpadateNotes(setUser, user, reqest.note, index)
                        }else{
                            setError(String(reqest.reason))
                        }
                    }}>Подтвердить измения</button> : ''}
                    <p>{error}</p>
                    <p>{user.note.length > 0 ? formatNoteTime(user.note[index].notedate) : ''}</p>
                </div>}
            </section>
        </div>
    )
}
