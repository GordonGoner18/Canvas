import { useState } from 'react';
import type { User } from '../../interface/interfaces'
import './make-note.css'
import { requestCreateNote } from '../../api/notes/create-note';
import { useNavigate } from 'react-router-dom';

interface Props{
    user: User;
    setUser: (value: User | null) => void;
}

export default function MakeNote({user, setUser}: Props){
    const [text, setText] = useState<string>('')
    const [title, setTitle] = useState<string>('')
    const [name, setName] = useState<string>('')
    const [error, setError] = useState<string>('')
    const navigate = useNavigate()
    
    const checkfelds = () => {
        if(name === '') setError('Введите имя')
        else if(title === '') setError('Введите заголовок')
        else if(text === '') setError('Введите текст')
        else return true
    }

    return(
        <div className='make-note'>
            <h1>Сделат заметку</h1>
            <label>Имя</label>
            <input onChange={(e)=>{setName(e.target.value)}}></input>
            <label>Заголовок</label>
            <input onChange={(e)=>{setTitle(e.target.value)}}></input>
            <label>Текст</label>
            <textarea className='note-text' onChange={(e)=>{setText(e.target.value)}}></textarea>
            <p>{error}</p>
            <button onClick={async ()=>{
                if(checkfelds() === true){
                    setError('')
                    const reqest = await requestCreateNote({text, title, name})
                    if(reqest.status){
                        setUser(
                            {
                                ...user,
                                note: [...user.note, reqest.note]
                            }
                        )
                        navigate('/notes')
                    }else{
                        setError(String(reqest.reason))
                    }
                }
            }} >Продолжить</button>
        </div>
    )
}