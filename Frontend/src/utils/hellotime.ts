export const hellotime = () =>{
    const now = ()=>new Date().getHours()
    if(now() > 6 && now() <= 12) return "Доброе утро "
    else if(now() > 12 && now() <= 18) return "Добрый день "
    else if(now() > 18) return "Добрый вечер "
    else if(now() > 0 && now() <= 6) return "Доброй ночи "
}