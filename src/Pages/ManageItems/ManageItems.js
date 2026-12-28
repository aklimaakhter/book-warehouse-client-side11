// import React from 'react';
// import useInventory from '../../hooks/useInventory';

// const ManageItems = () => {
//     const [inventories,setInventories] = useInventory();

//     const handleDelete = id =>{
//        const proceed = window.confirm('Are you sure delete?');
//        if(proceed){
//            const url =`https://book-warehouse-server-side-11.vercel.app/inventory/${id}`
//            fetch(url,{
//                method:'DELETE'
//            })
//            .then(res => res.json())
//            .then(data =>{
//                console.log(data);
//                const remaining = inventories.filter(inventory =>inventory._id !== id);
//                 setInventories(remaining);
//            })
//        }
//     }
//     return (
//         <div className='w-50 mx-auto'>
//             <h3>Manage Your Items</h3>
//             {
//                 inventories.map(inventory =><div key={inventory._id}>
//                     <h5>{inventory.name} <button className='btn btn-secondary' onClick={()=>handleDelete(inventory._id)}>Delete</button></h5>
//                 </div>)
//             }
//         </div>
//     );
// };

// export default ManageItems;

import React from 'react';
import useInventory from '../../hooks/useInventory';

const ManageItems = () => {
    const [inventories, setInventories] = useInventory();

    const handleDelete = async (id, name) => {
        if (!window.confirm(`"${name}" delete korben?`)) return;
        try {
            const res = await fetch(`https://book-warehouse-server-side-11.vercel.app/inventory/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error();
            setInventories(inventories.filter(item => item._id !== id));
        } catch {
            alert('Delete kora jayni, abar chesta korun');
        }
    };

    return (
        <div className="container my-5" style={{ maxWidth: '800px' }}>
            <h3 className="text-center text-primary mb-4">
                Manage Your Items ({inventories.length})
            </h3>
            <ul className="list-group shadow-sm">
                {inventories.map(({ _id, img, name, price, quantity }) => (
                    <li key={_id} className="list-group-item d-flex align-items-center gap-3 py-3">
                        <img src={img} alt={name} width="50" height="70"
                            className="rounded" style={{ objectFit: 'cover' }} />
                        <div className="flex-grow-1">
                            <h5 className="mb-1">{name}</h5>
                            <small className="text-muted">${price} · Quantity: {quantity}</small>
                        </div>
                        <button className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(_id, name)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ManageItems;