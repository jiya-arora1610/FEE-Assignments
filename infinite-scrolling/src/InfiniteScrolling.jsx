import React, { useState } from 'react'
import { useEffect, useRef } from 'react'
const limit  = 30;


const InfiniteScrolling = () => {
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [skip, setskip] = useState(0);
    const [total, setTotal] = useState(null);
    

    const loadingref = useRef(null);
    const moredata = total == null || skip < total
    
    async function loadingData(){
        setLoading(true);
        setError(null);
        try{
            const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
            if (!res.ok) throw new Error("API request failed");
            const data = await res.json();
            console.log(data);
            setProduct(prev=>[...prev, ...data.products]);
            setskip(prev=>prev+30);
            setTotal(data.total);

        }
        catch(error){
            setError(error.message);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        if(loading || error || !moredata) return
        const observer = new IntersectionObserver(
            ([entry])=>{
                if (entry.isIntersecting) loadingData()
            }, {rootMargin: "0px 0px 50px 0px"})
        observer.observe(loadingref.current)

        return ()=>observer.disconnect();
    },[skip, loading, moredata, error])

  return (
    <>
        <h1>InfiniteScrolling</h1>
        <ol>
          {product.map((product) => {
              return (<li key={product.id}>{product.title}</li>);
          })}
      </ol>

      {error && (<p>Failed: {error} <button onClick={loadingData}>Retry</button></p>)}

      <div ref={loadingref}>
        {loading && "loading..."}
        {!moredata && (<p>No more products</p>)}
      </div>
    </>
  )
}

export default InfiniteScrolling