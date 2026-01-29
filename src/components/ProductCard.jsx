import { useState } from 'react'
import ProductViewModal from './ProductViewModal'

const ProductCard = ({ productId, productName, image, description, price, discount, specialPrice, quantity }) => {
  const [openProductViewModal, setOpenProdutViewModal] = useState(false)
  const btnLoader = false
  const [selectedViewProduct, setSelectedViewProduct] = useState('')
  const isAvailable = quantity && Number(quantity) > 0
  const handleProductView = (product) => {
    setSelectedViewProduct(product)
    setOpenProdutViewModal(true)
    console.log(selectedViewProduct)
  }
  return (
    <div>
      <div onClick={() => handleProductView({ id: productId, productName, image, description, price, discount, specialPrice, quantity })} className=''>
        <img src={image} alt='' />
      </div>

      <div className=''>
        <h2 onClick={() => handleProductView({ id: productId, productName, image, description, price, discount, specialPrice, quantity })}>{productName}</h2>

        <div className=''>
          <p>{description}</p>
        </div>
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
      </div>
      <ProductViewModal open={openProductViewModal} setOpen={setOpenProdutViewModal} product={selectedViewProduct} isAvailable={isAvailable} />
    </div>
  )
}

export default ProductCard
