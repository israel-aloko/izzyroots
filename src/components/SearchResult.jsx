import React from 'react'
import { Link } from 'react-router-dom'

export const SearchResult = ({ result }) => {
    return (

        <Link to={`/shop/${result.id}`}>
        <div className="p-2.5 hover:bg-green-700 duration-300 ease-in-out">
        {result.name}</div>
        </Link>
    
    )

}
