// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useCreateUserWithEmailAndPassword,  useUpdateProfile } from 'react-firebase-hooks/auth';
// import './Register.css';
// import auth from '../../../firebase.init';
// import SocialLogin from '../SocialLogin/SocialLogin';
// import Loading from '../../Shared/Loading/Loading';

// const Register = () => {
//     const [agree, setAgree] = useState(false);
//     const [
//         createUserWithEmailAndPassword,
//         user,
//         loading,
//         error,
//     ] = useCreateUserWithEmailAndPassword(auth, { sendEmailVerification: true });
//     const [updateProfile,  updateError] = useUpdateProfile(auth);

//     const navigate = useNavigate();
      
//     if (loading) {
//         return <Loading></Loading>
//     }

//     const navigateLogin = () => {
//         navigate('/login');
//     }

//     if (user) {
//         console.log('user', user);
//     }

//     const handleRegister = async event => {
//         event.preventDefault();
//         const name = event.target.name.value;
//         const email = event.target.email.value;
//         const password = event.target.password.value;
//         // const agree = event.target.terms.checked;

//         await createUserWithEmailAndPassword(email, password);
//         await updateProfile({ displayName: name });
//         console.log('Updated profile');
//         navigate('/home');

//     }

//     return (
//         <div className='register-form mt-5'>
//             <h2 className='text-primary ' style={{ textAlign: 'center' }}>Please Register</h2>
//             <form onSubmit={handleRegister}>
//                 <input type="text" name="name" id="" placeholder='Your Name' />

//                 <input type="email" name="email" id="" placeholder='Email Address' required />

//                 <input type="password" name="password" id="" placeholder='Password' required />
//                 <input onClick={() => setAgree(!agree)} type="checkbox" name="terms" id="terms" />
//                 <label className={`ps-2 ${agree ? '' : 'text-danger'}`} htmlFor="terms">Accept terms and conditions </label>
//                 <input
//                     disabled={!agree}
//                     className='w-50 btn btn-primary  mx-auto mt-2'
//                     type="submit"
//                     value="Register" />
//             </form>
//             <p>Already have an account? <Link to="/login" className='text-danger pe-auto text-decoration-none' onClick={navigateLogin}>Please Login</Link> </p>
//             <SocialLogin></SocialLogin>
//         </div>
//     );
// };

// export default Register;


import React, { useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import auth from '../../../firebase.init';
import SocialLogin from '../SocialLogin/SocialLogin';
import '../Login/Login.css';

const messages = {
    'auth/email-already-in-use': 'This email is already registered. Please login.',
    'auth/weak-password': 'Password must be at least 6 characters.',
};

const Register = () => {
    const [agree, setAgree] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async event => {
        event.preventDefault();
        const form = event.target;
        const name = form.elements.name.value;
        const email = form.elements.email.value;
        const password = form.elements.password.value;
        setError('');
        setLoading(true);
        try {
            const { user } = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(user, { displayName: name });
            await sendEmailVerification(user);
            const { data } = await axios.post('https://book-warehouse-server-side-11.vercel.app/login', { email });
            localStorage.setItem('accessToken', data.accessToken);
            navigate('/', { replace: true });
        } catch (err) {
            setError(messages[err.code] || 'Registration failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className='login-page'>
            <div className='login-card'>
                <div className='login-icon'>📚</div>
                <h2 className='text-center'>Create Account</h2>
                <p className='text-center text-muted mb-4'>Join Book Warehouse today</p>

                <Form onSubmit={handleRegister}>
                    <Form.Group className='mb-3' controlId='registerName'>
                        <Form.Label>Name</Form.Label>
                        <Form.Control name='name' type='text' placeholder='Your name' required />
                    </Form.Group>

                    <Form.Group className='mb-3' controlId='registerEmail'>
                        <Form.Label>Email</Form.Label>
                        <Form.Control name='email' type='email' placeholder='you@example.com' required />
                    </Form.Group>

                    <Form.Group className='mb-2' controlId='registerPassword'>
                        <Form.Label>Password</Form.Label>
                        <Form.Control name='password' type={showPassword ? 'text' : 'password'} placeholder='At least 6 characters' minLength={6} required />
                    </Form.Group>

                    <Form.Check className='mb-2' id='registerShow' label='Show password' onChange={e => setShowPassword(e.target.checked)} />
                    <Form.Check className='mb-3' id='terms' label='Accept terms and conditions' onChange={e => setAgree(e.target.checked)} />

                    {error && <p className='text-danger small'>{error}</p>}

                    <Button variant='primary' className='w-100' type='submit' disabled={!agree || loading}>
                        {loading ? <Spinner animation='border' size='sm' /> : 'Register'}
                    </Button>
                </Form>

                <SocialLogin />

                <p className='text-center mt-4 mb-0'>
                    Already have an account? <Link to='/login' className='text-decoration-none fw-semibold'>Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;