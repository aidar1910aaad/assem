import Header from './components/Header';
import Footer from './components/Footer';
import ImageGallery from './components/ImageGallery';

export default function Home() {

  const images = [
    '/fash/1.PNG',
    '/fash/2.JPG',
    '/fash/3.JPG',
    '/fash/4.PNG',
    '/fash/5.PNG',
    '/fash/6.PNG',
    '/fash/7.PNG',
    '/fash/8.PNG',
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col w-full">
        <Header />
        <main className="flex-1">
          <ImageGallery images={images} title="Karina Vega Hair" />
        </main>
        <Footer />
      </div>
    </div>
  );
}
