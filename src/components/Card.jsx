import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();
  const isVeg = String(type).toLowerCase() === 'veg';

  return (
    <div className='w-[300px] h-[400px] rounded-xl bg-neutral-900 text-neutral-100 border border-neutral-800 shadow-xl
                    hover:shadow-2xl hover:ring-2 hover:ring-red-500/40 transition-all duration-200 p-3 flex flex-col gap-3'>
      <div className='w-full h-[60%] overflow-hidden rounded-lg'>
        <img src={image} alt={name} className='w-full h-full object-cover transition-transform duration-300 hover:scale-105' />
      </div>

      <div className='text-xl font-semibold truncate'>{name}</div>

      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-red-400'>₹ {price}/-</div>

        <div className={`flex items-center gap-2 text-sm font-medium px-2 py-1 rounded-md
                         ${isVeg ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
          {isVeg ? <LuLeafyGreen className='text-[18px]' /> : <GiChickenOven className='text-[18px]' />}
          <span className='uppercase'>{type}</span>
        </div>
      </div>

      <button
        className='mt-auto w-full p-3 rounded-lg bg-red-600 text-white hover:bg-red-500 active:bg-red-700
                   transition-all shadow-lg shadow-red-900/20'
        onClick={() => {
          dispatch(AddItem({ id, name, price, image, qty: 1 }));
          toast.success('Item added');
        }}
      >
        Add to dish
      </button>
    </div>
  )
}

export default Card
