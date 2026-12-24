import CharacterListLayout from "./layouts/CharacterListLayout"
import HeaderLayout from "./layouts/HeaderLayout"
import MainLayout from "./layouts/MainLayout"

function App() {
    return (
        <div className='flex flex-col h-lvh gap-3 p-2 bg-background text-fg-primary'>
            <HeaderLayout />
            <MainLayout />
            {/* <CharacterListLayout /> */}
        </div>
    )
}

export default App