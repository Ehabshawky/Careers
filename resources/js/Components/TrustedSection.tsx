import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

interface TrustedSectionProps {
    isAr: boolean;
}

export default function TrustedSection({ isAr }: TrustedSectionProps) {
    const styles = {
        highlight: "bg-gradient-to-r from-brand-600 to-accent-500",
    };

    return (
        <div className="bg-slate-50/50 dark:bg-slate-900/20 py-12 border-y border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className={`text-lg font-bold uppercase tracking-[0.2em] mb-8 gradient-text ${styles.highlight} inline-block`}>
                    {isAr ? 'شركات موثوقة' : 'Trusted Companies'}
                </p>
                <div className="w-full h-32 flex items-center justify-center dir-ltr">
                     {/* Swiper requires direction ltr for proper behavior or specific config for rtl, but commonly ltr is safer for logos unless scrolling direction matters significantly */}
                    <Swiper
                            modules={[Autoplay, FreeMode]}
                            spaceBetween={20}
                            slidesPerView={2} // Mobile default
                            loop={true}
                            freeMode={true}
                            speed={5000}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                640: { slidesPerView: 3 },
                                768: { slidesPerView: 4 },
                                1024: { slidesPerView: 5 },
                            }}
                        className="w-full h-full flex items-center"
                    >
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/KidZania_logo.svg.png" alt="KidZania" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/sky park.png" alt="SkyPark" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/Nutt Logo 3D.png" alt="Nutty Scientists" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/kids station.png" alt="Kids Station" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/edrak_logo.png" alt="Edrak" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        
                        {/* Duplicate for smoother loop if needed, though loop={true} handles it, explicitly adding can help if item count is low */}
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/KidZania_logo.svg.png" alt="KidZania" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/sky park.png" alt="SkyPark" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/Nutt Logo 3D.png" alt="Nutty Scientists" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/kids station.png" alt="Kids Station" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                        <SwiperSlide className="!flex !items-center !justify-center">
                            <img src="/images/partners/edrak_logo.png" alt="Edrak" className="h-16 w-36 object-contain transition-all duration-300 hover:scale-110" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </div>
    );
}
