// import React from 'react';
// import { Button } from 'react-bootstrap';
// import { useSignInWithGoogle } from 'react-firebase-hooks/auth';
// import { useLocation, useNavigate } from 'react-router-dom';
// import auth from '../../../firebase.init';
// import social from '../../../images/social/google logo.png'
// import Loading from '../../Shared/Loading/Loading';

// const SocialLogin = () => {
//     const [signInWithGoogle, user,loading, error] = useSignInWithGoogle(auth);
//     const navigate = useNavigate();
//     const location = useLocation();

//     let from = location.state?.from?.pathname || "/";
//     let errorElement;
//     if (loading ) {
//         return <Loading></Loading>
//     }

//     if (error) {
//         errorElement = <p className='text-danger'>Error: {error.message}</p>
//     }

//     if(user){
//         navigate(from, { replace: true });
//     }


//     return (
//         <div>
//             <div className='d-flex align-items-center '>
//                 <div style={{height:'1px'}} className='bg-primary w-50'></div>
//                 <p className='mt-2 px-2'>or</p>
//                 <div style={{ height: '1px' }} className='bg-primary w-50'></div>
//             </div>
//             <div>
//                 {errorElement}
//                 <Button onClick={() =>signInWithGoogle()} className='w-50 d-block mx-auto' variant="outline-primary">
//                     <img className='px-2' src={social} alt="" />
//                     Google Sign In</Button>
//             </div>
//         </div>
//     );
// };

// export default SocialLogin;


import React, { useEffect } from 'react';
import axios from 'axios';
import { Button } from 'react-bootstrap';
import { useSignInWithGoogle } from 'react-firebase-hooks/auth';
import { useLocation, useNavigate } from 'react-router-dom';
import auth from '../../../firebase.init';
import social from '../../../images/social/google logo.png'
import Loading from '../../Shared/Loading/Loading';

const SocialLogin = () => {
    const [signInWithGoogle, user,loading, error] = useSignInWithGoogle(auth);
    const navigate = useNavigate();
    const location = useLocation();

    let from = location.state?.from?.pathname || "/";
    let errorElement;

    useEffect(() => {
        if (!user) return;
        axios.post('https://book-warehouse-server-side-11.vercel.app/login', { email: user.user.email })
            .then(({ data }) => {
                localStorage.setItem('accessToken', data.accessToken);
                navigate(from, { replace: true });
            });
    }, [user, navigate, from]);
    if (loading ) {
        return <Loading></Loading>
    }

    if (error) {
        errorElement = <p className='text-danger'>Error: {error.message}</p>
    }


    return (
        <div>
            <div className='d-flex align-items-center '>
                <div style={{height:'1px'}} className='bg-primary w-50'></div>
                <p className='mt-2 px-2'>or</p>
                <div style={{ height: '1px' }} className='bg-primary w-50'></div>
            </div>
            <div>
                {errorElement}
                <Button onClick={() =>signInWithGoogle()} className='w-100' variant="outline-primary">
                    <img className='px-2' src={social} alt="" />
                    Google Sign In</Button>
            </div>
        </div>
    );
};

export default SocialLogin;