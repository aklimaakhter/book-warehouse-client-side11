import { useEffect, useState } from "react";

const useInventoryDetail = inventoryId =>{
    const [inventory, setInventory] = useState({});

    useEffect(() => {
        const url = `https://book-warehouse-server-side-11.vercel.app/inventory/${inventoryId}`
        fetch(url)
            .then(res => res.json())
            .then(data => setInventory(data))
    }, [inventoryId])
    return [inventory, setInventory]

}

export default useInventoryDetail;