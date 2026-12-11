import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    // const products=[
    //     {id:1,name:"Phone"},
    //     {id:2,name:"Laptop"},
    //     {id:3,name:"Tab"}
    // ]
    // use a useEffect hook that fetches product from backend during intial render
    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true)
                const response = await fetch('/') // use hook -> feature API -> base API
                if (!response) {
                    console.log('failed to fetch products')
                }
                const data = await response.json()
                setProducts(data)
                setLoading(false)
            } catch (error) {
                setError(error)
            }
        }
        fetchProducts();
    })
    if (error) {
        <div>{error}</div>
    }
    if (loading) {
        <div>loading</div>
    }
    return (
        <div>
            {products.map(product => (
                <ProductCard product={product} />
            ))}
        </div>
    )
}

export default ProductList