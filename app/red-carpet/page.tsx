import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageGallery from '../components/ImageGallery';

export default function RedCarpet() {
  const images = [
    '/red/1.PNG',
    '/red/2.JPG',
    '/red/3.PNG',
    '/red/4.PNG',
    '/red/5.PNG',
    '/red/6.PNG',
    '/red/7.PNG',
    '/red/8.JPG',
    '/red/9.JPG',
    '/red/10.JPG',
    '/red/11.PNG',
    '/red/12.JPG',
    '/red/13.JPG',
    '/red/14.PNG',
    '/red/15.PNG',
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col w-full">
        <Header />
        <main className="flex-1">
          <ImageGallery images={images} title="Red Carpet & Celebrity Collection" />
        </main>
        <Footer />
      </div>
    </div>
  );
}
