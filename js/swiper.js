(() => {
  const initProceduresSwiper = () => {
    const swiperEl = document.querySelector('.procedures_list.swiper');
    if (!swiperEl || typeof Swiper === 'undefined') return;

    const slider = swiperEl.closest('.procedures_slider');
    const prevButton =
      slider?.querySelector('.procedures_list_button_prev') ?? null;
    const nextButton =
      slider?.querySelector('.procedures_list_button_next') ?? null;
    const paginationEl =
      swiperEl
        .closest('.procedures_section')
        ?.querySelector('.procedures_pagination') ?? null;

    new Swiper(swiperEl, {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      watchOverflow: true,
      pagination: paginationEl
        ? {
            el: paginationEl,
            clickable: true,
          }
        : undefined,
      navigation:
        prevButton && nextButton
          ? {
              prevEl: prevButton,
              nextEl: nextButton,
            }
          : undefined,
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1280: {
          slidesPerView: 3,
        },
      },
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProceduresSwiper);
  } else {
    initProceduresSwiper();
  }
})();
