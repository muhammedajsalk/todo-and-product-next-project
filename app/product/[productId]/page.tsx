export async function generateMetadata({ params }:any) {
    const product = await fetch(`https://api.example.com/products/${params.productid}`).then((res) => res.json());
    return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }:any) {
    const product = await fetch(`https://api.example.com/products/${params.productId}`).then((res) => res.json());

    return (
        <div>
            <h1>{product.title}</h1>
            <p> {product.description}</p>
            <p>Price: ${product.price}</p>
        </div>
    )

}