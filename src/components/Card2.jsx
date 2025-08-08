import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';

function Card2({ name, id, price, image, qty }) {
  const dispatch = useDispatch();

  return (
    <div className='w-full h-[120px] p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 shadow-lg
                    flex justify-between items-center gap-4 hover:ring-2 hover:ring-red-500/40 transition-all'>
      {/* Left: image + name + qty */}
      <div className='flex items-center gap-4 w-[60%] h-full'>
        <div className='w-[120px] h-full overflow-hidden rounded-lg'>
          <img src={image} alt={name} className='w-full h-full object-cover' />
        </div>

        <div className='flex flex-col gap-3 w-[calc(100%-120px)]'>
          <div className='text-lg text-neutral-200 font-semibold line-clamp-1'>{name}</div>

          <div className='w-[120px] h-[44px] bg-neutral-800/70 flex rounded-lg overflow-hidden border border-neutral-700 font-semibold'>
            <button
              className='w-[33%] h-full bg-neutral-900 text-red-400 hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed'
              onClick={() => { if (qty > 1) dispatch(DecrementQty(id)); }}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
            >
              –
            </button>
            <span className='w-[34%] h-full bg-neutral-900/60 flex justify-center items-center text-neutral-200'>
              {qty}
            </span>
            <button
              className='w-[33%] h-full bg-neutral-900 text-red-400 hover:bg-neutral-700'
              onClick={() => dispatch(IncrementQty(id))}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Right: price + delete */}
      <div className='flex flex-col justify-start items-end gap-6'>
        <span className='text-xl text-red-400 font-semibold'>₹ {price}/-</span>
        <RiDeleteBin6Line
          className='w-[30px] h-[30px] text-red-400 cursor-pointer hover:text-red-300 transition-colors'
          onClick={() => dispatch(RemoveItem(id))}
          aria-label="Remove item"
        />
      </div>
    </div>
  )
}

export default Card2
