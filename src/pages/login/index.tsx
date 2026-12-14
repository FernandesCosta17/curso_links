import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/Input'
import { useState } from 'react';
import { auth } from '../../services/firebaseConnection'
import { signInWithEmailAndPassword } from 'firebase/auth'


export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPessword] = useState('')
    const navigate = useNavigate();

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (email === '' || password === '') {
            alert('Preencha todos os campos!')
            return;
        }

        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
                console.log('LOGADO COM SUCESSO!')
                navigate('/admin', { replace: true })
            })
            .catch((error) => {
                console.log('ERRO AO FAZER O LOGIN:')
                console.log(error);
            })
    }

    return (
        <div className="flex w-full h-screen items-center justify-center flex-col">
            <Link to='/'>
                <h1 className='mt-11 text-white mb-7 font-bold text-5xl'>Dev
                    <span className='bg-linear-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent'>Link</span>
                </h1>
            </Link>

            <form onSubmit={handleSubmit} className='w-full max-w-xl flex flex-col px-2'>
                <Input
                    placeholder='Digite o seu email...'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    placeholder='********'
                    value={password}
                    onChange={(e) => setPessword(e.target.value)}
                />

                <button
                    type='submit'
                    className='h-9 bg-blue-600 rounded border-0 text-lg font-medium'
                >
                    Entrar
                </button>

                <Link to="/register">
                    Criar conta
                </Link>
            </form>
        </div>
    )
}