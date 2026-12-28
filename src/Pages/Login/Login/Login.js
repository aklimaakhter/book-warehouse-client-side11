// import { async } from '@firebase/util';
// import React, { useRef } from 'react';
// import { Button, Form } from 'react-bootstrap';
// import { useSendPasswordResetEmail, useSignInWithEmailAndPassword } from 'react-firebase-hooks/auth';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import auth from '../../../firebase.init';
// import Loading from '../../Shared/Loading/Loading';
// import SocialLogin from '../SocialLogin/SocialLogin';
// import { toast } from 'react-toastify';

// import 'react-toastify/dist/ReactToastify.css';
// import axios from 'axios';

// const Login = () => {
//     const emailRef = useRef('');
//     const passwordRef = useRef('');
//     const navigate = useNavigate();
//     const location = useLocation();

//     let from = location.state?.from?.pathname || "/";
    

//     const [
//         signInWithEmailAndPassword,
//         user,
//         loading,
//         error,
//     ] = useSignInWithEmailAndPassword(auth);

//     const [sendPasswordResetEmail, sending] = useSendPasswordResetEmail(auth);
//     let errorElement;

//     if (loading || sending) {
//         return <Loading></Loading>
//     }
//     if (user) {
//         // navigate(from, { replace: true });
//     }

//     if (error) {
//         errorElement = <p className='text-danger'>Error: {error.message}</p> 
           
       
//     }
//     const handleSubmit = async event => {
//         event.preventDefault();
//         const email = emailRef.current.value;
//         const password = passwordRef.current.value;

//         await signInWithEmailAndPassword(email, password);
//         const { data } = await axios.post('https://book-warehouse-server-side-11.vercel.app/login', { email });
//         localStorage.setItem('accessToken', data.accessToken);
//         navigate(from, { replace: true });


//     }

//     const navigateRegister = event => {
//         navigate('/register');
//     }

//     const resetPassword = async () => {
//         const email = emailRef.current.value;
//         if (email) {
//             await sendPasswordResetEmail(email);
//             toast('Sent email');
//         }
//         else {
//             toast('Please enter your email address')
//         }
//     }
//     return (
//         <div className='w-50 mx-auto'>
//             <h2 className='text-center text-primary mt-5'>Please Login</h2>

//             <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-2" controlId="formBasicEmail">
//                     <Form.Control ref={emailRef} type="email" placeholder="Enter email" required />

//                 </Form.Group>

//                 <Form.Group className="mb-3" controlId="formBasicPassword">
//                     <Form.Control ref={passwordRef} type="password" placeholder="Password" required />
//                 </Form.Group>

//                 <Button variant="primary w-50 mx-auto d-block mb-3" type="submit">
//                     Login
//                 </Button>
//             </Form>
//             {errorElement}
//             <p className='text-center'>New to our page? <Link to='/register' className='text-primary pe-auto text-decoration-none'
//                 onClick={navigateRegister}>Please Register</Link></p>
//             <p className='text-center'>Forget Password? <button className='btn btn-link text-primary pe-auto text-decoration-none'
//                 onClick={resetPassword}>Reset Password</button></p>
//             <SocialLogin></SocialLogin>

//         </div>

//     );
// };

// export default Login;

import React, { useRef, useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useSendPasswordResetEmail } from 'react-firebase-hooks/auth';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import auth from '../../../firebase.init';
import SocialLogin from '../SocialLogin/SocialLogin';
import 'react-toastify/dist/ReactToastify.css';
import './Login.css';

const Login = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('');
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [sendPasswordResetEmail, sending] = useSendPasswordResetEmail(auth);

    const handleSubmit = async event => {
        event.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        setError('');
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            const { data } = await axios.post('https://book-warehouse-server-side-11.vercel.app/login', { email });
            localStorage.setItem('accessToken', data.accessToken);
            navigate(from, { replace: true });
        } catch (err) {
            setError('Login failed. Please check your email and password.');
            setLoading(false);
        }
    };

    const resetPassword = async () => {
        const email = emailRef.current.value;
        if (email) {
            await sendPasswordResetEmail(email);
            toast('Sent email');
        } else {
            toast('Please enter your email address');
        }
    };

    return (
        <div className='login-page'>
            <div className='login-card'>
                <div className='login-icon'>📚</div>
                <h2 className='text-center'>Welcome Back</h2>
                <p className='text-center text-muted mb-4'>Login to your Book Warehouse account</p>

                <Form onSubmit={handleSubmit}>
                    <Form.Group className='mb-3' controlId='formBasicEmail'>
                        <Form.Label>Email</Form.Label>
                        <Form.Control ref={emailRef} type='email' placeholder='you@example.com' required />
                    </Form.Group>

                    <Form.Group className='mb-2' controlId='formBasicPassword'>
                        <Form.Label>Password</Form.Label>
                        <Form.Control ref={passwordRef} type={showPassword ? 'text' : 'password'} placeholder='Enter your password' required />
                    </Form.Group>

                    <div className='d-flex justify-content-between align-items-center mb-3'>
                        <Form.Check id='showPassword' label='Show password' onChange={e => setShowPassword(e.target.checked)} />
                        <Button variant='link' className='text-decoration-none' onClick={resetPassword} disabled={sending}>
                            Forgot password?
                        </Button>
                    </div>

                    {error && <p className='text-danger small'>{error}</p>}

                    <Button variant='primary' className='w-100' type='submit' disabled={loading}>
                        {loading ? <Spinner animation='border' size='sm' /> : 'Login'}
                    </Button>
                </Form>

                <SocialLogin />

                <p className='text-center mt-4 mb-0'>
                    New here? <Link to='/register' className='text-decoration-none fw-semibold'>Create an account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;