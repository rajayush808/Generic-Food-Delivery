import React, { useContext } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {
  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext)

  function filter(category) {
    if (category === "All") {
      setCate(food_items)
    } else {
      let newList = food_items.filter((item) => (item.food_category === category))
      setCate(newList)
    }
  }

  let items = useSelector(state => state.cart)

  let subtotal = items.reduce((total, item) => total + item.qty * item.price, 0)
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes)

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-black via-neutral-950 to-neutral-900 text-neutral-100'>
      <Nav />

      {!input ? (
        <div className='flex flex-wrap justify-center items-center gap-5 w-full px-4 py-6'>
          {Categories.map((item) => (
            <div
              key={item.name}
              className='w-[140px] h-[150px] rounded-xl bg-neutral-900/70 border border-neutral-800 shadow-xl
                         hover:shadow-2xl hover:scale-[1.02] transition-all duration-200 cursor-pointer
                         ring-1 ring-red-500/0 hover:ring-red-500/40 p-5 flex flex-col items-start gap-4'
              onClick={() => filter(item.name)}
            >
              <div className='text-red-400 text-3xl'>{item.icon}</div>
              <div className='text-[18px] font-semibold text-neutral-200'>{item.name}</div>
            </div>
          ))}
        </div>
      ) : null}

      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8'>
        {cate.length > 1 ? cate.map((item) => (
          <Card
            key={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type}
          />
        )) : (
          <div className='text-center text-2xl text-red-500 font-semibold pt-5'>
            No dish found
          </div>
        )}
      </div>

      <div
        className={`w-full md:w-[40vw] h-full fixed top-0 right-0
                    bg-neutral-950/95 backdrop-blur-md text-neutral-100
                    ring-1 ring-neutral-800 shadow-2xl
                    p-6 transition-transform duration-500 flex flex-col items-center overflow-auto
                    ${showCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className='w-full flex justify-between items-center'>
          <span className='text-red-400 text-[18px] font-semibold'>Order items</span>
          <RxCross2
            className='w-[30px] h-[30px] text-red-400 cursor-pointer hover:text-neutral-300 transition-colors'
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            <div className='w-full mt-9 flex flex-col gap-6'>
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className='w-full border-y border-neutral-800 mt-7 flex flex-col gap-3 p-6'>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-neutral-300 font-medium'>Subtotal</span>
                <span className='text-red-400 font-semibold text-lg'>₹ {subtotal}/-</span>
              </div>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-neutral-300 font-medium'>Delivery Fee</span>
                <span className='text-red-400 font-semibold text-lg'>₹ {deliveryFee}/-</span>
              </div>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-neutral-300 font-medium'>Taxes</span>
                <span className='text-red-400 font-semibold text-lg'>₹ {taxes}/-</span>
              </div>
            </div>

            <div className='w-full flex justify-between items-center p-6'>
              <span className='text-2xl text-neutral-200 font-semibold'>Total</span>
              <span className='text-red-400 font-bold text-2xl'>₹ {total}/-</span>
            </div>

            <button
              className='w-[80%] p-3 rounded-lg bg-red-600 text-white hover:bg-red-500 active:bg-red-700
                         transition-all shadow-lg shadow-red-900/20'
              onClick={() => { toast.success("Order Placed..") }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className='text-center text-2xl text-red-500 font-semibold pt-5'>
            Empty Cart
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
