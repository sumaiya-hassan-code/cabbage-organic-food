import Container from "../(Componant)/Container"
import ProductCart from "../(Componant)/ProductCard"

const Products = [
  {
    id: 1,
    title: "Carrots Group Scal",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },
  {
    id: 2,
    title: "Red Hot Tomato",
    price: "25.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },
  {
    id: 3,
    title: "Brucoli Sliced Mix",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },{
    id: 4,
    title: "Orange Sliced Mix",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },{
    id: 5,
    title: "Sliced Red Apple",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },{
    id: 6,
    title: "Fresh Green Olive",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },{
    id: 7,
    title: "Yellow Orange Mix",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },
  {
    id: 8,
    title: "Fresh Juice pack",
    price: "32.00",
    oldPrice: "46.00",
    discount: "-29%",
    reviews: 24,
  },
]

const Featuredproduct = () => {
  return (
    <div>
      <Container>
        <div className="flex flex-col text-center mt-50">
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

export default Featuredproduct