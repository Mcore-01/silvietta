import CharacterListLayout from "./layouts/CharacterListLayout"
import HeaderLayout from "./layouts/HeaderLayout"

function App() {
    CharacterData
    return (
        <div className='flex flex-col h-lvh gap-20 p-2 bg-background text-fg-primary'>
            <HeaderLayout />
            <CharacterListLayout />
        </div>
    )
}

export default App