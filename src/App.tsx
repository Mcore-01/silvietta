import CharacterLayout from "./layouts/CharacterLayout"
import HeaderLayout from "./layouts/HeaderLayout"
import MainLayout from "./layouts/MainLayout"
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { getSelectedCharacter } from "./services/InitializationService"
import CharacterRegistryLayout from "./layouts/CharacterRegistryLayout"
import { ThemeProvider } from "./providers/ThemeProvider"
import { ConfirmProvider } from "./providers/ConfirmProvider"
import FooterLayout from "./layouts/FooterLayout"
import { NotificationProvider } from "./providers/NotificationProvider"
import OBR from "@owlbear-rodeo/sdk"
import { useEffect } from "react"

function App() {
    const initialPath = (() =>{
        const id = getSelectedCharacter();
        return id ? `/cha-list/${id}` : "";
    })();

    useEffect(() => {
        if(import.meta.env.DEV){
            return;
        }
        
        const unsubcribe = OBR.broadcast.onMessage("silvietta-ext", (event) => {
            console.log(event);
        })
    
        return unsubcribe;
    }, []);

    return (
        <ThemeProvider>
            <NotificationProvider>
                <div className='flex flex-col h-lvh bg-bg-primary text-fg-primary'>
                    <div className="flex flex-col h-175 w-210 self-center">
                        <ConfirmProvider>
                            <MemoryRouter initialEntries={[initialPath]}>
                                <Routes>
                                    <Route path="" element={
                                        <div className="h-full w-full">
                                            <HeaderLayout />
                                            <MainLayout />
                                        </div>
                                    }/>
                                    <Route path="/cha-list/:id" element={<div>
                                        <CharacterLayout /> 
                                        <FooterLayout />
                                    </div>}/>
                                    <Route path="/cha-registry" element={<div>
                                        <CharacterRegistryLayout /> 
                                        <FooterLayout />
                                    </div>}/>
                                </Routes>
                            </MemoryRouter>
                        </ConfirmProvider>
                    </div>
                </div>
            </NotificationProvider>
        </ThemeProvider>
    )
}

export default App