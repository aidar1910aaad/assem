import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageGallery from '../components/ImageGallery';

export default function Weddings() {
  const images = [
    '/wed/1.JPG',
    '/wed/2.JPG',
    '/wed/3.JPG',
    '/wed/4.JPG',
    '/wed/5.JPG',
    '/wed/6.JPG',
    '/wed/7.JPG',
    '/wed/8.JPG',
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col w-full">
        <Header />
        <main className="flex-1">
          <ImageGallery images={images} title="Wedding Collection" />
        </main>
        <Footer />
      </div>
    </div>
  );
} 