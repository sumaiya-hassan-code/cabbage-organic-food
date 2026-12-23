import Container from "../(Componant)/Container"
import ProductCart from "../(Componant)/ProductCard"
import {FeaturedProducts as Products } from "../(Componant)/productsData"



const Featured_product = () => {
  return (
    <div>
      <Container>
        <div className="flex flex-col text-center mt-10">
          <p className="text-[48px] font-bold text-[#232323]">Featured Products</p>
          <p className="text-[16px] text[#546375]">A highly efficient slip-ring scanner for today&apos;s diagnostic requirements.</p>
        </div>
        <div className="mt-20 gap-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Products.map((item) => (
            <ProductCart key={item.id} product={item}/>
          ))}
        </div>
        </div>
      </Container>
    </div>
  )
}

export default Featured_product