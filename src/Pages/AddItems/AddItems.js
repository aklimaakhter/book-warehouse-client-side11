// import React from 'react';
// import { useForm } from "react-hook-form";

// const AddItems = () => {
//     const { register, handleSubmit } = useForm();

//     const onSubmit = data => {
//         console.log(data);
//         const url =`https://book-warehouse-server-side-11.vercel.app/inventory`
//         fetch(url,{
//             method:'POST',
//             headers:{
//                 'content-type':'application/json'
//             },
//             body:JSON.stringify(data)
//         })
//         .then(res=>res.json())
//         .then(result =>{
//             console.log(result);
//         })
        
//     };
//     return (
//         <div className='w-50 mx-auto'>
//             <h2>Please add Items</h2>
//             <form className='d-flex flex-column' onSubmit={handleSubmit(onSubmit)}>
//                 <input className='mb-2' placeholder='Name' {...register("name", { required: true, maxLength: 20 })} />
//                 <textarea className='mb-2' placeholder='Description' {...register("description")} />
//                 <input className='mb-2' placeholder='Price' type="number" {...register("price")} />
//                 <input className='mb-2' placeholder='Quantity' type="number" {...register("price")} />
//                 <input className='mb-2' placeholder='Photo URL' type="tet" {...register("img")} />
//                 <input type="submit" value='Add Item' />
//             </form>
//         </div>
//     );
// };

// export default AddItems;


import React from 'react';
import { useForm } from "react-hook-form";

const AddItems = () => {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async data => {
        try {
            const res = await fetch('https://book-warehouse-server-side-11.vercel.app/inventory', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ id: Date.now(), ...data, quantity: Number(data.quantity) })
            });
            if (!res.ok) throw new Error();
            alert('Item added successfully');
            reset();
        } catch {
            alert('Item add kora jayni, abar chesta korun');
        }
    };

    return (
        <div className="container my-5" style={{ maxWidth: '600px' }}>
            <div className="bg-white shadow rounded-4 p-4">
                <h2 className="text-center text-primary mb-4">Add New Book</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <input className="form-control mb-1" placeholder="Book Name"
                        {...register("name", { required: true, maxLength: 50 })} />
                    {errors.name && <small className="text-danger">Name din (50 okkhorer moddhe)</small>}

                    <textarea className="form-control my-2" rows="3" placeholder="Description"
                        {...register("description")} />

                    <div className="row g-2 mb-2">
                        <div className="col-6">
                            <input className="form-control" type="number" step="0.01" min="0"
                                placeholder="Price" {...register("price", { required: true })} />
                        </div>
                        <div className="col-6">
                            <input className="form-control" type="number" min="0"
                                placeholder="Quantity" {...register("quantity", { required: true })} />
                        </div>
                    </div>
                    {(errors.price || errors.quantity) && <small className="text-danger">Price o Quantity din</small>}

                    <input className="form-control my-2" placeholder="Supplier Name"
                        {...register("supplierName")} />
                    <input className="form-control mb-3" type="url" placeholder="Photo URL"
                        {...register("img", { required: true })} />
                    {errors.img && <small className="text-danger d-block mb-2">Photo URL din</small>}

                    <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                        {isSubmitting ? 'Adding...' : 'Add Item'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddItems;