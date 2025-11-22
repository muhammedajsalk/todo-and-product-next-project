import { useState } from "react";
export default function AddToCart({ productid }:any) {
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        setAdded(true);
        console.log(`Product ${productid} added to cart`);
    };

    return (
        <button onClick={handleAddToCart}>
            {added ? "Added to Cart" : "Add to Cart"}
        </button>
    );
}



