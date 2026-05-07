import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Dropdown} from "react-bootstrap";

const MyNavbar = (args) => {

    return (
        <>
            <Navbar bg="primary" expand="md" data-bs-theme="dark" className="justify-content-center navbar-top" fixed="top">
                <Container>
                    <Navbar.Brand href="#home">LPM_P4</Navbar.Brand>
                    <Nav className="me-auto">
                        <Dropdown>
                            <Dropdown.Toggle id="student">Students</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('students')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                        <Dropdown>
                            <Dropdown.Toggle id="place">Places</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('places')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                        <Dropdown>
                            <Dropdown.Toggle id="reservation">Reservation</Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#" onClick={() => args.onHandle('reservations')}>Get</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </Nav>
                </Container>
            </Navbar>
        </>
    );
};
export default MyNavbar;