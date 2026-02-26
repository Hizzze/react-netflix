import { FavoriteButton } from "./FavoriteButton";


export function MovieCard({image, rating}) {
    return <div className='relative w-[200px] rounded-2xl overflow-hidden bg-neutral-800 shadow-lg hover:scale-105 transition-transform will-change-transform duration-300'>
        <div className='absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-md text-sm font-bold'>
            {rating}
        </div>
        <div className="absolute bottom-2 left-2 z-10 w-8 h-8">
            <FavoriteButton />
        </div>
        <img src={image} alt="Movie Poster" width={200} />
    </div>
}
