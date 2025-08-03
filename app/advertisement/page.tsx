import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageGallery from '../components/ImageGallery';

export default function Advertisement() {
  const images = [
    '/adv/1.PNG',
    '/adv/2.WEBP',
    '/adv/3.WEBP',
    '/adv/4.WEBP',
    '/adv/5.JPG',
    '/adv/6.JPG',
    '/adv/7.JPG',
    '/adv/8.JPG',
    '/adv/9.JPG',
    '/adv/10.JPG',
    '/adv/11.PNG',
    '/adv/12.PNG',
    '/adv/13.JPG',
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col w-full">
        <Header />
        <main className="flex-1">
          <ImageGallery images={images} title="Advertisement Collection" />
        </main>
        <Footer />
      </div>
    </div>
  );
} 