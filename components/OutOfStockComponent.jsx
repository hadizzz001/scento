import React from 'react';
import WhatsAppLink from './WhatsAppLink';

// `notOnSale`: a perfume that must not be ordered for now, not even in advance ("Coming Soon").
const OutOfStockComponent = ({ itemName, notOnSale }) => {
  const message = `I want to preorder this item ${itemName}`;

  return (
    <div>
      <p className='mt-10' style={{ color: "#222", fontSize: "24px" }}>{notOnSale || 'Out of Stock'}</p>
      {!notOnSale && (
        <WhatsAppLink button="preorder" className="Common_Button Common_Button--short MiniCart_Cart_CtaButton" text={message}>
          <span style={{color:'white'}}><center>PREORDER</center></span>
        </WhatsAppLink>
      )}
    </div>
  );
};

export default OutOfStockComponent;
