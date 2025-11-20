import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";

const ProductCarousel = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const featuredProducts = products.filter((p) => p.featured);
  const loopProducts = [...featuredProducts, ...featuredProducts];

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    let scrollAmount = 0;
    const scroll = () => {
      scrollAmount += 0.8; // speed
      marquee.scrollLeft = scrollAmount;

      if (scrollAmount >= marquee.scrollWidth / 2) {
        scrollAmount = 0;
      }

      requestAnimationFrame(scroll);
    };

    scroll();
  }, []);

  return (
    <div className="py-1 w-full relative">
      {/* Section Heading */}
      <div className="container mx-auto px-0 mb-5 text-center">
      <h2 className="text-center text-4xl font-extrabold tracking-tight mb-5 
      bg-gradient-to-r from-white via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg font-[Inter]">
        Featured Tools ✨
      </h2>
        <p className="text-muted-foreground">
          Trusted by top creators & teams
        </p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden select-none">
        <div
          ref={marqueeRef}
          className="flex gap-6 overflow-x-hidden whitespace-nowrap py-10"
        >
          {loopProducts.map((product, index) => (
            <Link
              key={index}
              to={`/product/${product.id}`}
              className="flex-shrink-0 group"
            >
              {/* Card */}
              <div
                className="
                w-40 h-28 sm:w-48 sm:h-32 rounded-2xl 
                backdrop-blur-xl bg-white/5 border border-white/10 
                shadow-[0_0_20px_rgba(0,255,210,0.1)]
                flex items-center justify-center
                transition-all duration-500
                group-hover:scale-110 
                group-hover:border-white/20 
                group-hover:shadow-[0_0_30px_rgba(0,255,210,0.5)]
                "
              >
                {/* Logo */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="
                  w-30 h-20 sm:w-28 sm:h-20 rounded x0.5
                  object-contain opacity-80
                  transition-all duration-500
                  group-hover:opacity-100 
                  group-hover:scale-110
                  drop-shadow-[0_0_8px_rgba(0,255,210,0.3)]
                  "
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;
