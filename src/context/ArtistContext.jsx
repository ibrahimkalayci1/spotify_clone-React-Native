import { createContext, useEffect, useState } from "react";
import axios from 'axios';
import { ArtistAPIOptions } from "../utils/apiOptions";

export const ArtistContext = createContext();

export const ArtistProvider = ({children}) => {

    const [artists, setArtists] = useState([ ]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    

useEffect(() => {
    // IIFE (immediately  invoking function expression )
    // anında çalışan fonksiyon ifadesi

        (async() => {

            const options = ArtistAPIOptions;

            try {
                const response = await axios.request (options)
                const data = response.data.artists.items.map((item) => item.data );
                setArtists(data);
            } 
            catch (error) {
            console.error(error)  
            setError(error.message)  
            }
            finally{
                setLoading(false)
            }

        } )()



}, {})






    return (
        <ArtistContext.Provider
        value={{artists,loading,error}}
        >
        {children}
        </ArtistContext.Provider>

    )

}