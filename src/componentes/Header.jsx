import './Header.css'

function Header(){
    return(
        <>
        <header>
            <a href="Header"><h1 class="Logo">Nintendo</h1></a>
            <input class="buscador" type="text"></input>
            <button type="submit">Login</button>
        </header>
        <div class="opciones">
            <ul class="lista">
                <a href="/paginas/SobreNintendo"><li>Sobre Nintendo</li></a>
                <a href="/paginas/NintendoSwitch2"><li>Nintendo Switch</li></a>
                <a href="/paginas/Zelda"><li>The Legend of Zelda</li></a>
            </ul>
        </div>
        </>
    )
}
export default Header;