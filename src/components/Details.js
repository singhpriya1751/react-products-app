import React, {useEffect, useState} from 'react'
import {useParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux"
import currencyFormatter from "currency-formatter";
import {BsDash, BsPlus} from "react-icons/bs";
import axios from 'axios';
const Details = () => {
    const [productsData, setProducts ] = useState({});
    const {id} = useParams();
    const productDetails = async() =>{
        console.log(">>>>>before details res");
        const res =  await axios.get(`https://fakestoreapi.com/products/${id}`);
        console.log(res,'>>>>details res');
        setProducts(res.data);
    }
        console.log(productsData,'>>>>> details data');
    useEffect(() => {
           productDetails();
        }, [])

    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch();
    const {product} = useSelector(state => state.ProductsReducer);
    useEffect(() => {
       dispatch({type: 'PRODUCT', id})
    }, [id])
    const decQuantity = () => {
        if(quantity > 1) {
            setQuantity(quantity-1)
        }
    }
    return (
        <div className="container mt-100">
            <div className="row">
                <div className="col-6">
                <div className="details__image">
                    <img src={productsData.image} alt={productsData.title}/>
                </div>
                </div>
                <div className="col-6">
                <div className="details__name">
                    {productsData.name}
                    {productsData.category}
                </div>
                <div className="details__prices">
                <span className="details__actaul">{currencyFormatter.format(productsData.price, { code: 'USD' })}</span>
                <span className="details__discount">{currencyFormatter.format(productsData.discountPrice, { code: 'USD' })}</span>
                </div>
                <div className="details__info">
                    <div className="details__incDec">
                    <span className="dec" onClick={decQuantity}><BsDash /></span>
    <span className="quantity">{quantity}</span>
    <span className="inc" onClick={() => setQuantity(quantity+1)}><BsPlus/></span>
    <button className="btn-default" onClick={() => dispatch({type: 'ADD_TO_CART', payload: {productsData, quantity} })}>add to cart</button>
    </div>
                </div>
                <div className="details__p">
                    <h4>Details</h4>
                    {productsData.description}
                </div>
                {/* Rating */}
                <div className="details__rating">
                    ⭐ {productsData.rating?.rate} / 5 ({productsData.rating?.count} reviews)
                </div>
                </div>
            </div>
        </div>
    )
}

export default Details;
