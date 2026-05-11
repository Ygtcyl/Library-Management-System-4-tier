import {useState, useEffect} from "react";
import Container from "react-bootstrap/Container";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Button from "react-bootstrap/Button";
import {ButtonGroup, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import {useForm} from "react-hook-form";
import Card from "react-bootstrap/Card";

var baseURL = import.meta.env.VITE_APP_API_URL + '/place';
var add = '/add';
var get = '/get/';
var edit = '/update/';
var del = '/delete/';

const Place = () => {
    const [places, setPlaces] = useState([]);
    const [place_, setPlace] = useState({id: 0, building: '', floor: '', room: '', seat: ''});
    const {
        register, resetField,
        handleSubmit, formState: {errors}
    } = useForm();
    const {handleSubmit: handleUpdate} = useForm();
    const [modalAdd, setModalAdd] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);

    useEffect(() => {
        getAllPlaces();
    }, []);

    const getAllPlaces = async () => {
        await axios.get(baseURL)
            .then((res) => setPlaces(res.data))
            .catch((err) => console.log(err));
    };

    const onAdd = async (data) => {
        await axios.post(baseURL + add, data)
            .then(() => {
                resetField("building");
                resetField("floor");
                resetField("room");
                resetField("seat");
                setModalAdd(false);
                getAllPlaces();
            })
            .catch((err) => console.log(err));
    };

    const onUpdate = async (pid) => {
        await axios.get(baseURL + get + pid)
            .then((res) => setPlace(res.data))
            .catch((err) => console.log(err));
        setModalUpdate(true);
    };

    const onUpdateSet = async () => {
        await axios.put(baseURL + edit + place_.id, place_)
            .then(() => getAllPlaces())
            .catch((err) => console.log(err));
        setModalUpdate(false);
    };

    const onDelete = (pid) => {
        let conf = confirm('Place ' + pid + ' will be deleted!');
        if (conf === true) {
            axios.delete(baseURL + del + pid)
                .then(() => getAllPlaces())
                .catch((err) => console.log(err));
        }
        ;

    };

    return (
        <div>
            {/* Modal for adding new customer */}
            <Modal show={modalAdd} onHide={() => setModalAdd(false)}>
                <Modal.Header closeButton>ADD PLACE</Modal.Header>
                <div>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleSubmit(onAdd)}>
                                <Form.Group className="mb-3" controlId="building">
                                    <Form.Control type="text" placeholder="Building"
                                                  {...register("building", {required: true})}/>
                                    {errors.building && <p style={{color: 'red'}}>Building is required</p>}
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="floor">
                                    <Form.Control type="text" placeholder="Floor"
                                                  {...register("floor", {required: true})}/>
                                    {errors.floor && <p style={{color: 'red'}}>Floor is required</p>}
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="room">
                                    <Form.Control type="text" placeholder="Room"
                                                  {...register("room", {required: true})}/>
                                    {errors.room && <p style={{color: 'red'}}>Room is required</p>}
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="seat">
                                    <Form.Control type="text" placeholder="Seat"
                                                  {...register("seat", {required: true})}/>
                                    {errors.seat && <p style={{color: 'red'}}>Seat is required</p>}
                                </Form.Group>
                                <Button variant="primary" type="submit" style={{float: "right"}}>Add</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </Modal>
            <Button variant="outline-info" className="mb-3" onClick={() => window.open(baseURL + "/place-pdf", "_blank")}>
                Download Place PDF
            </Button>
            {/* Modal for updating a customer */}
            <Modal show={modalUpdate} onHide={() => {
                setModalUpdate(false)
            }}>
                <Modal.Header closeButton>UPDATE PLACE</Modal.Header>
                <div>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleUpdate(onUpdateSet)}>
                                <Form.Group className="mb-3" controlId="pid">
                                    <Form.Control type="text" value={place_.id} disabled/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="building">
                                    <Form.Control type="text" placeholder="Building" value={place_.building}
                                                  onChange={(e) =>
                                                      setPlace({...place_, building: e.target.value})}/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="floor">
                                    <Form.Control type="text" placeholder="Floor" value={place_.floor}
                                                  onChange={(e) =>
                                                      setPlace({...place_, floor: e.target.value})}/>
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="room">
                                    <Form.Control type="text" placeholder="Room" value={place_.room}
                                                  onChange={(e) =>
                                                      setPlace({...place_, room: e.target.value})}/>
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="seat">
                                    <Form.Control type="text" placeholder="Seat" value={place_.seat}
                                                  onChange={(e) =>
                                                      setPlace({...place_, seat: e.target.value})}/>
                                </Form.Group>
                                <Button variant="primary" type="submit" style={{float: "right"}}>Update</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </Modal>

            {/* Showing all customers in a table */}
            <Card className="h-30 d-flex flex-column">
                <Card.Header>Places</Card.Header>
                <Card.Body style={{minHeight: 0}} className="h-100">
                    <Container fluid className="h-100">

                        <ButtonGroup className="float-end mb-2" aria-label="Add">
                            <Button variant="primary" onClick={() => {
                                setModalAdd(true);
                            }}>Add</Button>
                        </ButtonGroup>

                        <Table striped bordered hover>
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>BUILDING</th>
                                <th>FLOOR</th>
                                <th>ROOM</th>
                                <th>SEAT</th>
                                <th>OPERATIONS</th>
                            </tr>
                            </thead>
                            <tbody>
                            {places.map((place) => (
                                <tr key={place.id}>
                                    <td>{place.id}</td>
                                    <td style={{textAlign: "left"}}>{place.building}</td>
                                    <td style={{textAlign: "left"}}>{place.floor}</td>
                                    <td style={{textAlign: "left"}}>{place.room}</td>
                                    <td style={{textAlign: "left"}}>{place.seat}</td>
                                    <td>
                                        <ButtonGroup className="me-2" aria-label="Update">
                                            <Button variant="outline-warning" onClick={() => {
                                                onUpdate(place.id)
                                            }}>Update</Button>
                                        </ButtonGroup>
                                        <ButtonGroup className="me-2" aria-label="Delete">
                                            <Button variant="outline-danger" onClick={() => {
                                                onDelete(place.id)
                                            }}>Delete</Button>
                                        </ButtonGroup>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </Table>
                    </Container>
                </Card.Body>
            </Card>
        </div>
    );
};
export default Place
