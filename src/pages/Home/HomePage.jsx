import checkmark from '../../assets/images/icons/checkmark.png';
import { useEffect, useState } from 'react';
import {Header} from '../../components/Header';
import './HomePage.css';
import { Link } from "react-router";
import axios from 'axios';
import { formatMoney } from '../../utils/money';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({cart, loadCart}) {

  const [products,setProducts]=useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get('http://localhost:3000/api/products');
      setProducts(response.data);
    };

    fetchData();
  }, []);

    
  return (
    <>
    <Header cart={cart}/>
    <link rel="icon" type="image/png" href="/favicons/home-favicon.png" />
    <div className="home-page">
    <ProductsGrid products={products} loadCart={loadCart} />
    </div>
    </>
  );
}
