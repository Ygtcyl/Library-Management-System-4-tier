import { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Button from "react-bootstrap/Button";
import Moment from 'moment';
import { Modal } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useForm } from "react-hook-form";
import Card from "react-bootstrap/Card";
import { ButtonGroup } from "react-bootstrap";

var baseURL = import.meta.env.VITE_APP_API_URL + '/reservation';
var add = '/add'; var get = '/get/'; var del = '/delete/';

const Reservation = () => {
    const [reservationals, setReservations] = useState([]);
    const [students, setStudents] = useState([]);
    const [places, setPlaces] = useState([]);
    const [reserv, setReserv] = useState({
        id: 0,
        student: null,
        place: null,
        date: '',
        duration: '',
        reserved: false
    });


    const {
        register,
        resetField,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const { handleSubmit: handleUpdateForm } = useForm();

    const [modalAdd, setModalAdd] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);

    useEffect(() => {
        getAllReservations();
        getRelatedData();
    }, []);

    const getAllReservations = async () => {
        try {
            const response = await axios.get(baseURL + '/join');
            console.log('Reservations data:', response.data);
            setReservations(response.data);
        } catch (err) {
            console.error('Error fetching reservations:', err);
        }
    };

    const getRelatedData = async () => {
        try {
            const resStudents = await axios.get(import.meta.env.VITE_APP_API_URL + '/student');
            const resPlaces = await axios.get(import.meta.env.VITE_APP_API_URL + '/place');
            setStudents(resStudents.data);
            setPlaces(resPlaces.data);
        } catch (err) {
            console.log("Error fetching related data:", err);
        }
    };

    const onAdd = async (data) => {
        try {
            if (data.duration) data.duration = parseFloat(data.duration);
            await axios.post(baseURL + add, data);
            resetField("studentId");
            resetField("placeId");
            resetField("date");
            resetField("duration");
            setModalAdd(false);
            getAllReservations();
        } catch (err) {
            console.log(err);
        }
    };

    const onUpdate = async (cid) => {
        await axios.get(baseURL + get + cid)
            .then((res) => {
                setReserv(res.data);
                setModalUpdate(true);
            })
            .catch((err) => console.log(err));
    };

    const onUpdateSet = async () => {
        try {
            const payload = {};
            if (reserv.place && reserv.place.id) payload.placeId = reserv.place.id;
            if (reserv.date) payload.date = reserv.date;
            if (reserv.duration !== undefined && reserv.duration !== null) payload.duration = parseFloat(reserv.duration);
            if (reserv.reserved !== undefined) payload.isReserved = reserv.reserved;
            await axios.patch(baseURL + '/patch/' + reserv.id, payload);
            getAllReservations();
            setModalUpdate(false);
        } catch (err) {
            console.log(err);
        }
    };

    const onDelete = (cid) => {
        let conf = confirm('Reservation ' + cid + ' will be deleted!');
        if (conf === true) {
            axios.delete(baseURL + del + cid)
                .then(() => getAllReservations())
                .catch((err) => console.log(err));
        }
    };

    return (
        <div>
            {/* ADD RESERVATION MODAL */}
            <Modal show={modalAdd} onHide={() => setModalAdd(false)}>
                <Modal.Header closeButton>ADD RESERVATION</Modal.Header>
                <Modal.Body>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleSubmit(onAdd)}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Student</Form.Label>
                                    <Form.Select {...register("studentId", { required: "Student is required" })}>
                                        <option value="">Select Student</option>
                                        {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </Form.Select>
                                    {errors.studentId && <p className="text-danger small">{errors.studentId.message}</p>}
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Place</Form.Label>
                                    <Form.Select {...register("placeId", { required: "Place is required" })}>
                                        <option value="">Select Place</option>
                                        {places.map(p => <option key={p.id} value={p.id}>{p.building} - {p.room}</option>)}
                                    </Form.Select>
                                    {errors.placeId && <p className="text-danger small">{errors.placeId.message}</p>}
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Date</Form.Label>
                                    <Form.Control type="datetime-local" {...register("date", { required: "Date is required" })} />
                                    {errors.date && <p className="text-danger small">{errors.date.message}</p>}
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Duration (hours)</Form.Label>
                                    <Form.Control type="number" step="0.1" min="0.1" {...register("duration", { required: "Duration is required", min: { value: 0.000001, message: "Duration must be > 0" } })} />
                                    {errors.duration && <p className="text-danger small">{errors.duration.message}</p>}
                                </Form.Group>

                                <Button variant="primary" type="submit" style={{ float: "right" }}>Add</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Modal.Body>
            </Modal>

            {/* UPDATE RESERVATION MODAL */}
            <Modal show={modalUpdate} onHide={() => setModalUpdate(false)}>
                <Modal.Header closeButton>UPDATE RESERVATION</Modal.Header>
                <Modal.Body>
                    <Card>
                        <Card.Body>
                            <Form onSubmit={handleUpdateForm(onUpdateSet)}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Reservation ID</Form.Label>
                                    <Form.Control type="text" value={reserv.id} disabled />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Place</Form.Label>
                                    <Form.Select value={reserv.place?.id || ''} onChange={(e) => {
                                        const pid = e.target.value;
                                        const selected = places.find(p => p.id == pid);
                                        setReserv({ ...reserv, place: selected || null });
                                    }}>
                                        <option value="">Select Place</option>
                                        {places.map(p => <option key={p.id} value={p.id}>{p.building} - {p.room}</option>)}
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Date</Form.Label>
                                    <Form.Control type="datetime-local" value={reserv.date ? Moment(reserv.date).format('YYYY-MM-DDTHH:mm') : ''} onChange={(e) => setReserv({ ...reserv, date: Moment(e.target.value).format('YYYY-MM-DDTHH:mm:ss') })} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Duration (hours)</Form.Label>
                                    <Form.Control type="number" step="0.1" min="0.1" value={reserv.duration || ''} onChange={(e) => setReserv({ ...reserv, duration: e.target.value })} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Check
                                        type="checkbox"
                                        label="Is Reserved?"
                                        checked={reserv.reserved}
                                        onChange={(e) => setReserv({ ...reserv, reserved: e.target.checked })}
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" style={{ float: "right" }}>Update</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Modal.Body>
            </Modal>
            <Button variant="outline-info" className="mb-3" onClick={() => window.open(baseURL + "/reservation-pdf", "_blank")}>
                Download Reservation PDF
            </Button>
            {/* MAIN TABLE CARD */}
            <Card className="mt-4">
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <span>Reservations Management</span>
                    <Button variant="primary" size="sm" onClick={() => setModalAdd(true)}>+ New Reservation</Button>
                </Card.Header>
                <Card.Body>
                    <Container fluid>
                        <Table striped bordered hover responsive>
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>STUDENT</th>
                                <th>PLACE</th>
                                <th>DATE</th>
                                <th>DURATION</th>
                                <th>ISRESERVED</th>
                                <th>OPERATIONS</th>
                            </tr>
                            </thead>
                            <tbody>
                            {reservationals && reservationals.length > 0 ? (
                                reservationals.map((reservation) => (
                                    <tr key={reservation.id}>
                                        <td>{reservation.id}</td>
                                        <td>{reservation.student?.name}</td>
                                        <td>{reservation.place?.building} - {reservation.place?.room}</td>
                                        <td>{Moment(reservation.date).format('DD/MM/YYYY HH:mm')}</td>
                                        <td>{reservation.duration ? reservation.duration + ' h' : ''}</td>
                                        <td>{reservation.reserved ? 'Reserved' : 'Available'}</td>
                                        <td>
                                            <ButtonGroup>
                                                <Button variant="outline-warning" size="sm" onClick={() => onUpdate(reservation.id)}>
                                                    Edit
                                                </Button>
                                                <Button variant="outline-danger" size="sm" onClick={() => onDelete(reservation.id)}>
                                                    Delete
                                                </Button>
                                            </ButtonGroup>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center">No reservations found</td>
                                </tr>
                            )}
                            </tbody>
                        </Table>
                    </Container>
                </Card.Body>
            </Card>
        </div>
    );
};

export default Reservation;