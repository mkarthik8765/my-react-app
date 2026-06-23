const ProductCard =(props)=>{
  return(
    <div>
      <h2>{props.title}</h2>
      <p>Price: Rs.{props.price}</p>

    </div>
  )
}
export default ProductCard