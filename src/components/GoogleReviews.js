import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "./GoogleReviews.css";

const reviews = [
  {
    id: 1,
    name: "Priyanka V K",
    rating: 5,
    text: "Doctor Manoj was very kind, and was helpful in answering all our questions asked. Gave us the right suggestions for the cause, Great experience for the first time and will be going for all my future needs",
  },
  {
    id: 2,
    name: "Pallavi Pallavi",
    rating: 5,
    text: "I had an excellent experience Dr.Anitha was incredible, professional and compassionate, making me feel cared for throughout my visit. The facilities were clean and well-maintained, and I appreciated the clear communication from my healthcare team regarding my treatment plan. I would highly recommend to anyone in need of medical care",
  },
  {
    id: 3,
    name: "Kalavakunta Ammulu",
    rating: 5,
    text: "I consulted Dr. anitha madam throughout my pregnancy, and I couldn't have asked for a better experience. She was always approachable, explained every step clearly, and made me feel confident and supported. Her calm and positive approach made my journey to motherhood so much smoother. Truly grateful for her care!",
  },
  {
    id: 4,
    name: "Sasi Priya",
    rating: 5,
    text: "I met Anitha ma'am for my PCOD issues. She listened carefully to all my queries and answered them patiently. As a woman, I had many inhibitions, but the way she spoke made me feel very comfortable. Thank you so much, ma'am.",
  },
  {
    id: 5,
    name: "Prathap kumar",
    rating: 4,
    text: "Sukam Speciality Clinic is really good. Dr Anitha Maam.. is really supportive and she explains our queries very well. My wife pregnancy period is going very smoothly in this hospital. I would recommend for every one for their pregnancy journey...Love u Dr.Anitha Maam...",
  },
];

export default function GoogleReviews() {
  return (
    <div id="reviews" className="clinic-slider patient-reviews">
      <h2>What our patients say</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 8000, pauseOnMouseEnter: true, disableOnInteraction: true }}
        loop
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{ 700: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
      >
        {reviews.map((review) => (
          <SwiperSlide key={review.id}>
            <article className="review-card">
              <h3><span aria-hidden="true">{review.name.charAt(0)}</span>{review.name}</h3>
              <p>“{review.text}”</p>
              <div className="rating" aria-label={review.rating + " out of 5 stars"}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
