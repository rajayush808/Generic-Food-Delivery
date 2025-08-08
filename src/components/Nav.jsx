import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  const { input, setInput, setCate, setShowCart } = useContext(dataContext);
  const items = useSelector(state => state.cart);

  useEffect(() => {
    const q = (input || '').toLowerCase().trim();
    const newlist = food_items.filter(item =>
      item.food_name.toLowerCase().includes(q)
    );
    setCate(newlist);
  }, [input, setCate]);

  return (
    <div className='w-full h-[90px] sticky top-0 z-40
                    bg-neutral-950/70 backdrop-blur-md border-b border-neutral-800
                    flex justify-between items-center px-5 md:px-8'>
      {/* Logo */}
      <div className='w-[60px] h-[60px] rounded-md bg-neutral-900 border border-neutral-800
                      flex justify-center items-center shadow-xl'>
        <MdFastfood className='w-[30px] h-[30px] text-red-500' />
      </div>

      {/* Search */}
      <form
        className='w-[45%] md:w-[70%] h-[56px] bg-neutral-900 border border-neutral-800
                   rounded-md shadow-md flex items-center gap-3 px-4
                   focus-within:ring-2 focus-within:ring-red-500/40'
        onSubmit={(e) => e.preventDefault()}
      >
        <IoSearch className='w-[22px] h-[22px] text-red-400' />
        <input
          type="text"
          placeholder='Search items...'
          className='w-full bg-transparent outline-none text-[16px] md:text-[18px]
                     text-neutral-100 placeholder:text-neutral-400'
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </form>

      {/* Cart */}
      <div
        className='w-[60px] h-[60px] rounded-md bg-neutral-900 border border-neutral-800
                   flex justify-center items-center shadow-xl relative cursor-pointer
                   hover:ring-2 hover:ring-red-500/40 transition-all'
        onClick={() => setShowCart(true)}
        aria-label="Open cart"
      >
        <span
          className='absolute -top-1 -right-1 min-w-[24px] h-[24px] px-1
                     bg-red-600 text-white text-sm font-bold rounded-full
                     flex items-center justify-center'
        >
          {items.length}
        </span>
        <LuShoppingBag className='w-[30px] h-[30px] text-red-500' />
      </div>
    </div>
  )
}

export default Nav
