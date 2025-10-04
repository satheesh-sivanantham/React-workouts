
// 1. Create context using the createContext
// 1.1 Use the context usng useContext
// 2. Provide the context using <Provider>
// 3. consume the context using useContext

import { createContext, useContext } from "react";


//Create context 
const AppContext = createContext();

//Use context 

export const useAppContext = ()=> useContext(AppContext);

//Provide the context 

export const ProvideAppcontext = ({children}) => {
    const userDetail = {name:'Sanjay', password:'sanjay@123'}

    return(
        <>

        <AppContext.Provider value={userDetail}>
            {children}
        </AppContext.Provider>
        </>
    )

}