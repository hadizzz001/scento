export const storefront = 'https://scentodiitalia.com';
export const isProduction = () => process.env.CONTEXT === 'production';
export const winterProductIds = [
  '689a46a4ce35174fe8008ab9',
  '6a340c0e38c1a3dc4505d141',
  '68bdabead64315e09cfb06cc',
];
export const shopMetadata = () => ({
  title: { absolute: 'Affordable 35 mL Perfume in Lebanon | Scento d’Italia' },
  description: 'Explore Scento d’Italia’s 35 mL perfumes from $5, including fresh, floral and woody scents. Delivery is charged separately.',
  ...(isProduction()
    ? { alternates: {canonical: storefront + '/shop'} }
    : { robots: {index:false, follow:false} }),
});
