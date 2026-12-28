import React from 'react';
import { useNavigate } from 'react-router-dom';

const Inventory = ({ inventory }) => {
    const { _id, img, name, description, price, quantity, supplierName } = inventory;
    const navigate = useNavigate();

    return (
        <div>
            <div className="card h-100">
                <img src={img} className="card-img-top" alt={name} />
                <div className="card-body">
                    <h5 className="card-title fw-bold">{name}</h5>
                    <p className="fs-5 text-primary fw-semibold">${price}</p>
                    <p className="text-muted small">{description}</p>
                    <p>
                        <span className="badge bg-success">Quantity: {quantity}</span>
                    </p>
                    <p className="small mb-3">{supplierName}</p>
                    <button onClick={() => navigate(`/inventory/${_id}`)} className="btn btn-primary">
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Inventory;