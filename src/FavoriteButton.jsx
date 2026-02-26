import { useEffect, useState } from "react"
export function FavoriteButton() {
    const [isFavorite, setIsFavorite] = useState(false)

    useEffect(() => {
        return () => {
            clearTimeout()
        }
    },[])


    return <div className="favorite-button cursor-pointer" onClick={() => setIsFavorite(!isFavorite)}>
        {isFavorite ? "❤️" : "🤍"}
    </div>
}
