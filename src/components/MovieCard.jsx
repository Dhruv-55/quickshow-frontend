import { StarIcon } from "lucide-react"
import React from "react"
import { useNavigate } from "react-router-dom"
import TimeFormat from "../lib/TimeFormat"

export default function MovieCard({movie}) {
    const navigate = useNavigate()
    console.log(movie)
    return (
        <div className="flex flex-col  justify-between p-3 bg-gray-800 rounded-2xl hover:-translate-y-1 transition duration-300 w-66 cursor-pointer">
            <img 
            onClick={() => navigate(`/movies/${movie.id}`)}
            src={movie.poster_path} alt=""  className="rounded-lg h-66 w-full object-cover object-center cursor-pointer "/>
            <p className="font-semibold  mt-2 truncate">{movie.title}</p>
            <p className="text-gray-400 mt-2 truncate">
                {
                    new Date(movie.release_date).getFullYear() + " | " + movie.genres.slice(0, 2).map((genre) => genre.name).join(" | ") +" " + TimeFormat(movie.runtime)
                }
            </p>
            <div className="flex items-center justify-between mt-2">
                <button onClick={() => navigate(`/movies/${movie.id}`)} className="px-4 py-2 bg-primary text-white hover:bg-primary-dull transition rounded-full font-medium cursor-pointer">Buy Tickets</button>
                <p className="flex items-center gap-1 tex-sm mt-1 pr-1 text-gray-400">
                    <StarIcon className="w-4 h-4 text-primary fill-primary" >{movie.vote_average.toFixed(1)}</StarIcon>
                </p>
            </div>
        </div>
    )
}