import CharacterListLayout from "./layouts/CharacterListLayout"
import HeaderLayout from "./layouts/HeaderLayout"
import MainLayout from "./layouts/MainLayout"
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { getSelectedCharacter } from "./services/InitializationService"

function App() {
    const initialPath = (() =>{
        const id = getSelectedCharacter()
        return id ? `/cha-list/${id}` : ""
    })()

    return (
        <div className='flex flex-col h-lvh gap-3 p-2 bg-background text-fg-primary'>
            <HeaderLayout />
            <MemoryRouter initialEntries={[initialPath]}>
                <Routes>
                    <Route path="" element={<MainLayout />}/>
                    <Route path="/cha-list/:id" element={<CharacterListLayout />}/>
                </Routes>
            </MemoryRouter>
        </div>
    )
}

export default App