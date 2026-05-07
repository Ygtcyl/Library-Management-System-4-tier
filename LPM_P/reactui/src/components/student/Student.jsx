import { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import Button from "react-bootstrap/Button";
import { ButtonGroup, Modal } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useForm } from "react-hook-form";

// URL Yapılandırması
const baseURL = import.meta.env.VITE_APP_API_URL + '/student';
const add = '/add';
const get = '/get/';
const edit = '/update/';
const del = '/delete/';

const Student = () => {
    // State Tanımlamaları
    const [students, setStudents] = useState([]);
    const [person, setPerson] = useState({ id: 0, name: '', department: '' });

    // React Hook Form Yapılandırması
    const {
        register, resetField,
        handleSubmit, formState: { errors }
    } = useForm();

    // Güncelleme formu için ayrı bir handle (Validation gerekiyorsa errors buraya da eklenebilir)
    const { handleSubmit: handleUpdate } = useForm();

    const [modalAdd, setModalAdd] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);

    // İlk yüklemede verileri çek
    useEffect(() => {
        getAllStudents();
    }, []);

    const getAllStudents = async () => {
        await axios.get(baseURL)
            .then((res) => setStudents(res.data))
            .catch((err) => console.log(err));
    };

    const onAdd = async (data) => {
        await axios.post(baseURL + add, data)
            .then(() => {
                resetField("name");
                resetField("department");
                setModalAdd(false);
                getAllStudents();
            })
            .catch((err) => console.log(err));
    };

    const onUpdate = async (pid) => {
        await axios.get(baseURL + get + pid)
            .then((res) => {
                setPerson(res.data);
                setModalUpdate(true);
            })
            .catch((err) => console.log(err));
    };

    const onUpdateSet = async () => {
        await axios.put(baseURL + edit + person.id, person)
            .then(() => {
                getAllStudents();
                setModalUpdate(false);
            })
            .catch((err) => console.log(err));
    };

    const onDelete = (pid) => {
        if (window.confirm(`Student ${pid} will be deleted!`)) {
            axios.delete(baseURL + del + pid)
                .then(() => getAllStudents())
                .catch((err) => console.log(err));
        }
    };

    return (
        <div className="p-3">
            {/* Modal for adding new student */}
            <Modal show={modalAdd} onHide={() => setModalAdd(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>ADD STUDENT</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Card className="border-0">
                        <Card.Body>
                            <Form onSubmit={handleSubmit(onAdd)}>
                                <Form.Group className="mb-3" controlId="name">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter name"
                                        {...register("name", { required: true })}
                                    />
                                    {errors.name && <p className="text-danger small mt-1">Name is required</p>}
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="department">
                                    <Form.Label>Department</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter department"
                                        {...register("department", { required: true })}
                                    />
                                    {errors.department && <p className="text-danger small mt-1">Department is required</p>}
                                </Form.Group>

                                <div className="d-flex justify-content-end">
                                    <Button variant="primary" type="submit">Save Student</Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Modal.Body>
            </Modal>
            <Button variant="outline-info" className="mb-3" onClick={() => window.open(baseURL + "/student-pdf", "_blank")}>
                Download Student PDF
            </Button>
            {/* Modal for updating a student */}
            <Modal show={modalUpdate} onHide={() => setModalUpdate(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>UPDATE STUDENT</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Card className="border-0">
                        <Card.Body>
                            <Form onSubmit={handleUpdate(onUpdateSet)}>
                                <Form.Group className="mb-3" controlId="pid">
                                    <Form.Label>Student ID</Form.Label>
                                    <Form.Control type="text" value={person.id} disabled />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="upd_name">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={person.name}
                                        onChange={(e) => setPerson({ ...person, name: e.target.value })}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="upd_dept">
                                    <Form.Label>Department</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={person.department}
                                        onChange={(e) => setPerson({ ...person, department: e.target.value })}
                                    />
                                </Form.Group>

                                <div className="d-flex justify-content-end">
                                    <Button variant="warning" type="submit">Update Information</Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Modal.Body>
            </Modal>

            {/* Students Table */}
            <Card className="shadow-sm">
                <Card.Header className="bg-white py-3 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Students List</h5>
                    <Button variant="success" onClick={() => setModalAdd(true)}>
                        + Add New Student
                    </Button>
                </Card.Header>
                <Card.Body className="p-0">
                    <Container fluid className="p-0">
                        <Table hover responsive className="mb-0">
                            <thead className="bg-light">
                            <tr>
                                <th className="px-4">ID</th>
                                <th>NAME</th>
                                <th>DEPARTMENT</th>
                                <th className="text-center">OPERATIONS</th>
                            </tr>
                            </thead>
                            <tbody>
                            {students.map((student) => (
                                <tr key={student.id}>
                                    <td className="px-4 align-middle">{student.id}</td>
                                    <td className="align-middle text-start">{student.name}</td>
                                    <td className="align-middle text-start">{student.department}</td>
                                    <td className="text-center">
                                        <ButtonGroup size="sm">
                                            <Button variant="outline-warning" onClick={() => onUpdate(student.id)}>
                                                Update
                                            </Button>
                                            <Button variant="outline-danger" onClick={() => onDelete(student.id)}>
                                                Delete
                                            </Button>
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

export default Student;