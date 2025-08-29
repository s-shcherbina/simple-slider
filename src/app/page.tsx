import Slider from '@/components/Slider';

const images = [
	'/images/img-1.jpg',
	'/images/img-2.jpg',
	'/images/img-3.jpg',
	'/images/img-4.jpg',
	'/images/img-5.jpg',
	'/images/img-6.jpg',
	'/images/img-7.jpg',
	'/images/img-8.jpg',
	'/images/img-9.jpg',
	'/images/img-10.jpg',
	'/images/img-11.jpg',
	'/images/img-12.jpg',
	'/images/img-13.jpg',
	'/images/img-14.jpg',
	'/images/img-15.jpg',
	'/images/img-16.jpg',
];

export default function Home() {
	return (
		<main className='px-2'>
			{/* <div className='absolute left-0 gap-4'>
				<Slider images={images} />
			</div> */}
			<Slider images={images} />
		</main>
	);
}
