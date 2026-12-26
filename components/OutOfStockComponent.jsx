import React from 'react';
import WhatsAppLink from './WhatsAppLink';

const OutOfStockComponent = ({ itemName }) => {
  const message = `I want to preorder this item ${itemName}`;

  return (
    <div>
      <p className='mt-10' style={{ color: "#222", fontSize: "24px" }}>Out of Stock</p>
      <WhatsAppLink button="preorder" className="Common_Button Common_Button--short MiniCart_Cart_CtaButton" text={message}>
        <span style={{color:'white'}}><center>PREORDER</center></span>
      </WhatsAppLink>
    </div>
  );
};

export default OutOfStockComponent;
