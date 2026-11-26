const reducedMotion = window.matchMedia(
	'(prefers-reduced-motion: reduce)',
).matches;

const stepsList = document.querySelector('.steps__list');
const stepsWrapper = document.querySelector(
	'.steps__swiper .swiper-wrapper',
);

if (stepsList && stepsWrapper) {
	const items = [...stepsList.querySelectorAll('li')];
	const groups = [2, 1, 2, 1, 1];
	let number = 0;

	groups.forEach((count) => {
		const slide = document.createElement('div');
		slide.className = 'swiper-slide steps__swiper-slide';

		items.slice(number, number + count).forEach((item) => {
			number += 1;
			const block = document.createElement('div');
			block.className = 'steps__swiper-block';

			const slideNumber = document.createElement('p');
			slideNumber.className = 'steps__swiper-slide__number';
			slideNumber.textContent = number;

			const text = document.createElement('p');
			text.className = 'steps__swiper-text';
			text.innerHTML = item.innerHTML;

			block.append(slideNumber, text);
			slide.append(block);
		});

		stepsWrapper.append(slide);
	});
}

const chessplayers = new Swiper('.chessplayers__swiper', {
	loop: true,
	slidesPerView: 3,
	spaceBetween: 30,
	navigation: {
		nextEl: '.button-next',
		prevEl: '.button-prev',
	},
	pagination: {
		el: '.swiper-pagination',
		type: 'custom',
		renderCustom: function (swiper, current, total) {
			return current + ' / ' + total;
		},
	},
	autoplay: reducedMotion
		? false
		: {
				delay: 4000,
				disableOnInteraction: false,
			},
	breakpoints: {
		320: {
			slidesPerView: 1,
			spaceBetween: 10,
		},
		867: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
		1197: {
			slidesPerView: 3,
			spaceBetween: 30,
		},
	},
});

const steps = new Swiper('.steps__swiper', {
	loop: false,
	spaceBetween: 30,
	slidesPerView: 1,
	pagination: {
		el: '.steps__swiper-pagination',
	},
	navigation: {
		nextEl: '.steps__swiper-button-next',
		prevEl: '.steps__swiper-button-prev',
	},
	breakpoints: {
		320: {
			slidesPerView: 1,
			spaceBetween: 10,
		},
		867: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
	},
});
