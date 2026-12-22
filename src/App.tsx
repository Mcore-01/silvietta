import CharacterListLayout from "./layouts/CharacterListLayout"
import HeaderLayout from "./layouts/HeaderLayout"
import { CharacterData } from "./data/CharacterData"

function App() {
    CharacterData
    return (
        <div className='flex flex-col h-lvh gap-20 p-2 bg-background text-fg-primary'>
            <HeaderLayout />
            <CharacterListLayout character={CharacterData[0]} />
        </div>
    )
}

export default App