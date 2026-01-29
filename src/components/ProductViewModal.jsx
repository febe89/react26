const ProductViewModal = ({ product, isAvailable, open, setOpen }) => {
  const { id: productId, productName, image, description, price, discount, specialPrice, quantity } = product
  return (
    <div>
      {open && (
        <div className=''>
          <img src={image} alt='' />
          <h3>{productName}</h3>
          <div className=''>
            {specialPrice ? (
              <div className=''>
                <span>{Number(price).toFixed(2)}</span>
                <span>{Number(specialPrice).toFixed(2)}</span>
              </div>
            ) : (
              <span>{Number(price).toFixed(2)}</span>
            )}
            <button>{isAvailable ? 'Add To Cart' : 'Stock Out'}</button>
          </div>
          <p>{description}</p>
        </div>
      )}
      {open && <button onClick={() => setOpen(false)}>X</button>}
    </div>
  )
}

export default ProductViewModal
