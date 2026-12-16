import { useState } from 'react'
import {Header} from '../components/Header'


export function Page404({ cart }) {
  return (
    <>
      <Header cart={cart} />
      <h1>Error Page not found</h1>
    </>
  );
}
