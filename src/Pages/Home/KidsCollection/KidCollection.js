// import React from 'react';

// const KidCollection = ({collection}) => {
//     const {name, img,price}= collection;
//     return (
//         <div className=' g-2 col-sm-12 col-md-6 col-lg-2 '>
//                 <div className="card " style={{ width: "10rem", height: "380px" }}>
//                     <img style={{ height: '200px' }} src={img} className="card-img-top" alt="..." />
//                     <div className="card-body">
//                         <div className='mb-2'>
//                             <h5 className="card-title">{name}</h5>
//                             <p className="card-text">${price}</p>
//                         </div>
//                         <div >
//                             <button type="button" className="btn btn-primary">Buy Now</button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
        
        
//     );
// };

// export default KidCollection;


import React from 'react';

const KidCollection = ({ collection }) => {
    const { name, img, price } = collection;
    return (
        <div className="col-6 col-md-4 col-lg-3">
            <div className="card h-100 w-100 overflow-hidden">
                <img
                    src={img}
                    alt={name}
                    className="card-img-top"
                    style={{ width: '100%', height: 'auto', aspectRatio: '2 / 3', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{name}</h5>
                    <p className="card-text text-primary fw-bold">${price}</p>
                    <button type="button" className="btn btn-primary w-100 mt-auto">Buy Now</button>
                </div>
            </div>
        </div>
    );
};

export default KidCollection;