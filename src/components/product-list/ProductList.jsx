import ProductCard from "./ProductCard"



function ProdudctList({Products}){
    
    return(
        <>
            {Products.map((product) => (
                <ProductCard
                id = {product.id}
                name = {product.name}
                price = {product.price}
                description = {product.description}
                />
            ))}
        </>
    )
}

export default ProdudctList