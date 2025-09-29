import React, { useEffect, useState } from 'react'
import Header from "./Header"
import {useSelector} from "react-redux";
import currencyFormatter from "currency-formatter";
import {Link} from "react-router-dom"
import axios from 'axios';
const Home = () => {
    const [productsData, setProducts ] = useState([]);
    const productDetails = async() =>{
        console.log(">>>>>before res");
        const res =  await axios.get("https://fakestoreapi.com/products");
        console.log(res,'>>>>res');
        setProducts(res.data);
    }
        console.log(productsData,'>>>>>data');
    useEffect(() => {
           productDetails();
        }, []) 

    const {products} = useSelector(state => state.ProductsReducer);


    return (
        <div>
            <Header />
            <div className="container">
                <div className="row">
                    {productsData.map(product => (
                    //     <div className="col-3" key={product.id}>
                    //         <div className="product">
                    //             <div className="product__img">
                    //                 <Link to={`/details/${product.id}`}><img src={`/images/${product.image}`} alt="image name"/></Link>
                    //             </div>
                    //             <div className="product__name">
                    //                 {product.name}
                    //             </div>
                    //             <div className="row">
                    //                 <div className="col-6">
                    //                     <div className="product__price">
                    // <span className="actualPrice">{currencyFormatter.format(product.price, { code: 'USD' })}</span> <span className="discount">{product.discount}%</span>
                    //                     </div>
                    //                 </div>
                    //                 <div className="col-6">
                    //                     <div className="product__discount__price">
                    //                     {currencyFormatter.format(product.discountPrice, { code: 'USD' })}
                    //                     </div>
                    //                 </div>
                    //             </div>
                    //         </div>
                    //     </div>
                    <div className="col-3" key={product.id}>
                        <div className="product">
                            <div className="product__img">
                            <Link to={`/details/${product.id}`}>
                                <img src={product.image} alt={product.title} />
                            </Link>
                            </div>
                            <div className="product__name">
                            {product.title}
                            </div>
                            <div className="row">
                            <div className="col-6">
                                <div className="product__price">
                                <span className="actualPrice">
                                    {currencyFormatter.format(product.price, { code: 'USD' })}
                                </span>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="product__discount__price">
                                ⭐ {product.rating.rate} / 5
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Home
