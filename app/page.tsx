import Body from '../components/Body';
import 'swiper/css';
import { latestProducts } from './lib/catalogue';

// Made on the server, so the HTML already links to the newest perfumes: search
// engines read them without running JavaScript. Netlify keeps this copy and
// remakes it at most every 5 minutes, so a visit doesn't run a function each time.
export const revalidate = 300;

export default async function Home() {
  const latest = await latestProducts();

  return (
    <main className="overflow-hidden">
      <Body latest={latest ? { products: latest, at: Date.now() } : null} />
    </main>
  );
}
