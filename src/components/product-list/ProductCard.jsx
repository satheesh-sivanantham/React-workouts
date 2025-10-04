import './product.css'

function ProductCard({id,name,price,description}){
    return(
        <>
        <div className="productCard">
            <p>{id}</p>
            <p>{name}</p>
            <p>{price}</p>
            <p>{description}</p>
            </div>
        </>
    )
}

export default ProductCard