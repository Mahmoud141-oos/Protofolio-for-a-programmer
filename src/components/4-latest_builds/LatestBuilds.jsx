// import Libraries
import { useEffect, useState } from "react";
import { Container } from "reactstrap"
import { Swiper, SwiperSlide } from 'swiper/react';

// import required modules
import { Pagination } from 'swiper/modules';


// import styles
import 'swiper/css';
import 'swiper/css/pagination';

import "./LatestBuilds.css"
import { HashLink } from "react-router-hash-link";

// slider images

const sliderImages = [
    { id: 1, src: "/src/assets/slide1.png", alt: "slide1" },
    { id: 2, src: "/src/assets/slide2.webp", alt: "slide2" },
    { id: 3, src: "/src/assets/slide3.webp", alt: "slide3" },
    { id: 4, src: "/src/assets/slide4.webp", alt: "slide4" },
    { id: 5, src: "/src/assets/slide5.webp", alt: "slide5" },
    { id: 6, src: "/src/assets/slide6.webp", alt: "slide6" },
    { id: 7, src: "/src/assets/slide7.png", alt: "slide7" },
    { id: 8, src: "/src/assets/slide8.webp", alt: "slide8" },
    { id: 9, src: "/src/assets/slide9.webp", alt: "slide9" }
]

const LatestBuilds = () => {
    const [slidesPerView, setSlidesPerView] = useState(4);
    const [spaceBetween, setSpaceBetween] = useState(60);

    useEffect(() => {
        function handleResize() {
            if (window.innerWidth < 900) {
                setSpaceBetween(30);
                setSlidesPerView(3);
            } else {
                setSpaceBetween(60);
                setSlidesPerView(4);
            }

            if (window.innerWidth < 500) {
                setSlidesPerView(2);
            }
        }

        // استدعاء الدالة مرة أولية لضبط القيم
        handleResize();

        // إضافة مستمع لحدث تغيير حجم النافذة
        window.addEventListener('resize', handleResize);

        // تنظيف المستمع عند إلغاء التثبيت
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="latest-builds-section" id="latestbuilds">
            <Container>
                <h1>Latest Builds. <HashLink smooth to="/projects" className="view-projects">View Projects</HashLink></h1>
            </Container>
            <div className="slider">
                <Swiper
                    slidesPerView={slidesPerView}
                    spaceBetween={spaceBetween}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    {
                        sliderImages.map((item) => (
                            <SwiperSlide key={item.id}>
                                <img src={item.src} alt={item.alt} className="slider-img" />
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
        </div>
    )
}

export default LatestBuilds