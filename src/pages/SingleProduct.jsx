import React, { use, useState } from "react"
import { useEffect } from "react"
import { useParams } from "react-router-dom"


export default function SingleProduct() {
    const { id } = useParams()
    const api_url = `https://fakestoreapi.com/products/${id}`
    const [product, setProduct] = useState({})


    useEffect(() => {
        fetch(api_url)
            .then(res => res.json())
            .then(data => {

                console.log(data);
                setProduct(data);
            })
    }, [id])

    return (
        <>

            <div>

                <h1>SingleProduct</h1>
            </div>
            <div className="card col-5 mx-auto my-5">
                <img src={product?.image} className="card-img-top" alt={product?.name} />
                <div className="card-body">
                    <h5 className="card-title">{product?.name}</h5>
                    <p className="card-text">{product?.species}</p>
                </div>
            </div>
        </>
    )
}