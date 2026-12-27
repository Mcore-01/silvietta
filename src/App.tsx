import CharacterListLayout from "./layouts/CharacterListLayout"
import HeaderLayout from "./layouts/HeaderLayout"
import MainLayout from "./layouts/MainLayout"
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { getSelectedCharacter } from "./services/InitializationService"
import CharacterRegistryLayout from "./layouts/CharacterRegistryLayout"
import { ThemeProvider } from "./providers/ThemeProvider"

function App() {
    const initialPath = (() =>{
        const id = getSelectedCharacter()
        return id ? `/cha-list/${id}` : ""
    })()

    return (
        <ThemeProvider>
            <div className='flex flex-col h-lvh bg-background text-fg-primary'>
                <div className="flex flex-col h-150 w-210 self-center">
                    <MemoryRouter initialEntries={[initialPath]}>
                        <Routes>
                            <Route path="" element={
                                <div className="h-full w-full">
                                    <HeaderLayout />
                                    <MainLayout />
                                </div>
                            }/>
                            <Route path="/cha-list/:id" element={<CharacterListLayout />}/>
                            <Route path="/cha-registry" element={<CharacterRegistryLayout />}/>
                        </Routes>
                    </MemoryRouter>
                </div>
            </div>
        </ThemeProvider>
    )
}

export default App