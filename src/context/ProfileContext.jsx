import { createContext, useEffect, useState } from "react";
import { ProfileAPIOptions } from "../utils/apiOptions";
import axios from "axios";

export const ProfileContext = createContext();

export const ProfileProvider =({children}) => {


        const[profile,setProfile] = useState(null)

        const [loading,setLoading] = useState(true)

        const [error,setError] = useState(null)

       useEffect(() => {


        (async() =>  {
           try {

            const response = await axios.request(ProfileAPIOptions);

                   setProfile(response.data)           
        } catch (err) {
            setError(err.message)
            console.log(err)
           }
           finally{
            setLoading(false)
           }
        }  )()


       },[] )


    return (
        <ProfileContext.Provider  value={{profile,loading,error}} >
                 {children}
        </ProfileContext.Provider>
    )
}