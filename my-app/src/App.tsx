import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

{
    /* jsx 문법 */
}
function App() {
    let hello = "Hello React";
    return (
        <div className="container">
            <h1 className="greeting">{hello}</h1>
            <p>반갑습니다</p>
            <br />
            <p>열공하세요</p>
        </div>
    );
}

export default App;
