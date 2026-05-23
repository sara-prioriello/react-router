import { useState, useEffect } from "react"
import { Link } from "react-router-dom";

export default function Prodotti() {

    const api_url = "https://fakestoreapi.com/products"
    const [products, setProducts] = useState([]);



    function fetchData(url) {

        fetch(url)
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setProducts(data)

            })
    }

    useEffect(() => fetchData(api_url), [])

    return (

        <>
            <h1>Prodotti</h1>
            <div className="container d-flex">
                <div className="row">
                    {
                        products.map(product => (
                            <div className="col-12 col-md-6 col-lg-4 mb-4" style={{ width: "18rem" }} key={product.id}>

                                <div className="h-100">
                                    <img src={product.image} className="card-img-top" alt="..." />
                                    <div className="card-body">
                                        <h5 className="card-title">{product.title}</h5>
                                        <Link to={`/products/${product.id}`}>View More</Link>

                                        <p className="card-text">{product.description}</p>
                                    </div>
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item">{product.category}</li>
                                        <li className="list-group-item">{product.price}</li>
                                        <li className="list-group-item">A third item</li>
                                    </ul>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div >
        </>
    )


}