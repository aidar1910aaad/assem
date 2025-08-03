import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    

<div className="flex flex-col justify-center items-center min-h-screen bg-white">
<Header />
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          
          <div className="max-w-2xl mx-auto">
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                <a 
                  href="mailto:b.s.assem@gmail.com" 
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-lg"
                >
                  b.s.assem@gmail.com
                </a>
              </div>
              
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone</h3>
                <a 
                  href="tel:+13232037832" 
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-lg"
                >
                  +1 (323) 203-7832
                </a>
              </div>
              
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Instagram</h3>
                <a 
                  href="https://www.instagram.com/makeupbyasem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-lg"
                >
                  @makeupbyasem
                </a>
              </div>
            </div>
          </div>
        </div>
<Footer />
</div>
  );
} 