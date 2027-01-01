import './data.css'
import editeImg from '../../../img/edite.png'
import { useNavigate } from 'react-router-dom'
import { requestEditeEmailSendCode } from '../../../api/sendMail/2fa/sendcode/edite-email-sendcode'


export function PersonalDataPage() {
    const navigate = useNavigate()

    return (
        <section className="account-data">
            <h1>Личные данные</h1>
            <div className="account-email">
                <h2>Электронная почта</h2>
                <button
                onClick={async () =>{
                    const request = await requestEditeEmailSendCode()
                    if(request.status === false) alert(`Произошла ошибка: ${request}`)
                    else navigate('checkcode/editeemail')
                }}
                >
                    <img alt="" src={editeImg} width={20} height={20} />
                    Изменить
                </button>
            </div>
        </section>
    )
}
