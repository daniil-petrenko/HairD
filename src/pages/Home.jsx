import Header from '@/components/Header';
import MainLayout from '@/layouts/MainLayout/MainLayout';
import Hero from '@/sections/Hero';
import Flash from '@/components/Flash';
import Services from '@/sections/Services';
import Placeholder from '@/sections/Placeholder';
import Gallery from '@/sections/Gallery';
import Image from '@/sections/Image';
import Transform from '@/sections/Transform';
import Follow from '@/sections/Follow';
import Book from '@/sections/Book';

const Home = () => {
   return (
      <MainLayout>
         <Hero />
         <Flash />
         <Services />
         <Placeholder />
         <Gallery />
         <Image />
         <Transform />
         <Follow />
         <Book />
      </MainLayout>
   );
};

export default Home;
