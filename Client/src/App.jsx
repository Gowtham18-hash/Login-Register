import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import signUp from './signUp'
import Login from "./Login";
import {Routes, Route, BrowserRouter} from 'react-router-dom'
function App(){
    return (
        <BrowserRouter>
        <Routes>

            <Route path="/register" element={<signUp/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            
        </Routes>
        
        </BrowserRouter>
    )
}
export default App