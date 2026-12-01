import carouselFade from '../assets/carousel-fade.png';
import { PARTNER_LOGOS } from '../data/cargoData';

export function LogoCarousel() {
  return (
    <section
      aria-label="Trusted logistics partners"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[36px]"
    >
      <div className="relative h-[71px] overflow-hidden flex items-center">
        {/* Scrolling Track (duplicated for seamless loop) */}
        <div className="flex items-center animate-marquee w-max">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-[80px] md:gap-[100px] pr-[80px] md:pr-[100px] shrink-0"
              aria-hidden={loopIndex === 1}
            >
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={`${loopIndex}-${logo.id}`}
                  className="shrink-0 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity"
                >
                  <img
                    src={logo.src}
                    alt={loopIndex === 0 ? logo.alt : ''}
                    style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Left Soft Edge Fade */}
        <img
          src={carouselFade}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-full w-[90px] sm:w-[150px] object-cover rotate-180 -scale-y-100 z-10"
        />

        {/* Right Soft Edge Fade */}
        <img
          src={carouselFade}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-full w-[70px] sm:w-[90px] object-cover z-10"
        />
      </div>
    </section>
  );
}
