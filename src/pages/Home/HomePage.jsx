import checkmark from '../../assets/images/icons/checkmark.png';
import { useEffect, useState } from 'react';
import {Header} from '../../components/Header';
import './HomePage.css';
import { useSearchParams } from "react-router";
import axios from 'axios';
import { formatMoney } from '../../utils/money';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({cart, loadCart}) {

  const [products,setProducts]=useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      const response = await axios.get("/api/products", {
        params: search ? { search } : {},
      });
      if (active) setProducts(response.data);
    };

    fetchData();
    return () => {
      active = false;
    };
  }, [search]);

    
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
