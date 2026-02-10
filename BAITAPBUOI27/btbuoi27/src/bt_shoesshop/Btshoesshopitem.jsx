import React from 'react'

const Btshoesshopitem = ({ item, onViewDetail }) => {
  return (
    <div className='card'>
      <img src={item.image} alt={item.name} />
      <div className='card-body'>
        <h3 className='card-title' style={{ fontSize: '18px' }}>{item.name}</h3>
        <p className='card-text'>{item.price}$</p>
        
   
        <button 
          className='btn btn-success'
          data-bs-toggle="modal"
          data-bs-target="#modelId"
          onClick={() => onViewDetail(item)}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default Btshoesshopitem