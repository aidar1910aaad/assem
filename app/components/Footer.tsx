export default function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="text-center space-y-4 text-gray-800">
        <div className="flex justify-center items-center gap-2 text-lg font-light">
          <span>EMAIL:</span>
          <a
            href="mailto:b.s.assem@gmail.com"
            className="text-gray-800 transition-all duration-500 ease-in-out
              hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500
              active:text-transparent active:bg-clip-text active:bg-gradient-to-r active:from-purple-500 active:to-pink-500"
          >
            b.s.assem@gmail.com
          </a>
        </div>
                 <div className="flex justify-center items-center gap-2 text-lg font-light">
           <span>INSTAGRAM:</span>
           <a
             href="https://www.instagram.com/makeupbyasem"
             target="_blank"
             rel="noopener noreferrer"
             className="text-gray-800 transition-all duration-500 ease-in-out
               hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500
               active:text-transparent active:bg-clip-text active:bg-gradient-to-r active:from-purple-500 active:to-pink-500"
           >
             @makeupbyasem
           </a>
         </div>
         <div className="flex justify-center items-center gap-2 text-lg font-light">
           <span>PHONE:</span>
           <a
             href="tel:+13232037832"
             className="text-gray-800 transition-all duration-500 ease-in-out
               hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500
               active:text-transparent active:bg-clip-text active:bg-gradient-to-r active:from-purple-500 active:to-pink-500"
           >
             +1 (323) 203-7832
           </a>
         </div>
      </div>
    </footer>
  );
}
