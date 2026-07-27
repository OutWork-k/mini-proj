import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../Store/store";
import { toggleTheme } from "../../feathers/Theme/ThemeSlice";
import "./Header.scss";


function Header() {

    const dispatch = useDispatch();


    const dark = useSelector(
        (state: RootState)=> state.theme.dark
    );


    useEffect(()=>{

        if(dark){
            document.body.className = "dark";
        }
        else{
            document.body.className = "";
        }

    },[dark]);



    return (

        <header className="header">

            <h1>
                My Board
            </h1>


            <button
                onClick={()=>dispatch(toggleTheme())}
            >

                {
                    dark
                    ? "☀️ Light"
                    : "🌙 Dark"
                }

            </button>

        </header>

    );
}


export default Header;