import './App.css'
import MyNavbar from "./components/MyNavbar.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import {useState} from "react";

import Student from "./components/student/Student.jsx";
import Place from "./components/place/Place.jsx";
import Reservation from "./components/reservation/Reservation.jsx";


const App = () => {
    const [param, setParam] = useState('')

    const handler = (arg) => setParam(arg);

    return (
        <div>
            <MyNavbar onHandle={handler}/>
            <div>
                {
                    {
                        'students': <Student/>,
                        'places': <Place/>,
                        'reservations': <Reservation/>
                    }[param]
                }
            </div>
        </div>
    );
};

export default App
