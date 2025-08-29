'use client';

import Image from 'next/image';
import Link from 'next/link';

const Slider = ({ images }: { images: string[] }) => {
	return (
		<div className='overflow-hidden relative h-[160px] md:h-[200px] mask'>
			<div className='absolute flex scrollLeft '>
				{[...images, ...images].map((img, idx) => (
					<div
						className='slide h-[160px] min-w-[160px] md:h-[200px] md:min-w-[200px]'
						key={idx}
					>
						<Link
							href='/'
							className='absolute top-25 left-7 md:top-35 md:left-12.5 p-1 bg-green-600 text-white w-[100px] flex justify-center rounded-4xl z-10 invisible'
						>
							Перейти
						</Link>
						<Image
							src={img}
							alt={`slide ${idx + 1}`}
							fill
							className='rounded-xl object-cover px-1'
							sizes='160px'
							priority
						/>
					</div>
				))}
			</div>
		</div>
	);
};
export default Slider;
