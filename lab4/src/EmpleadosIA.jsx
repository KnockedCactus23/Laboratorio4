import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Table,
  Button,
  Container,
  FormGroup,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Card,
  CardBody,
  CardTitle,
  Badge
} from "reactstrap";

const data = [
  { id: 1, nombre: "Jorge Carranza", empresa: "Tec", cargo: "Gerente", correo: "jorge.carranza@tec.com", prioridad: "Alta", telefono: "555-1234" },
  { id: 2, nombre: "Ramon Velez", empresa: "Banorte", cargo: "Supervisor", correo: "ramon.velez@banorte.com", prioridad: "Media", telefono: "555-5678" },
  { id: 3, nombre: "Hugo Sanchez", empresa: "Real Madrid", cargo: "Jugador", correo: "hugo.sanchez@realmadrid.com", prioridad: "Alta", telefono: "555-9012" },
  { id: 4, nombre: "Rafael Marquez", empresa: "Barcelona", cargo: "Jugador", correo: "rafael.marquez@barcelona.com", prioridad: "Alta", telefono: "555-3456" },
  { id: 5, nombre: "Carlos Alcaraz", empresa: "Mallorca", cargo: "Jugador", correo: "carlos.alcaraz@mallorca.com", prioridad: "Media", telefono: "555-7890" },
];

class EmpleadosIA extends React.Component {

  state = {
    data: data,
    modalActualizar: false,
    modalInsertar: false,
    form: {
      id: "",
      nombre: "",
      empresa: "",
      cargo: "",
      correo: "",
      prioridad: "",
      telefono: "",
    },
  };

  mostrarModalActualizar = (dato) => {
    this.setState({
      form: dato,
      modalActualizar: true,
    });
  };

  cerrarModalActualizar = () => {
    this.setState({ modalActualizar: false });
  };

  mostrarModalInsertar = () => {
    this.setState({
      modalInsertar: true,
      form: { id: "", nombre: "", empresa: "", cargo: "", correo: "", prioridad: "", telefono: "" },
    });
  };

  cerrarModalInsertar = () => {
    this.setState({ modalInsertar: false });
  };

  handleChange = (e) => {
    this.setState({
      form: {
        ...this.state.form,
        [e.target.name]: e.target.value,
      },
    });
  };

  editar = (dato) => {
    const arreglo = this.state.data.map((registro) => {
      if (dato.id === registro.id) {
        return { ...dato };
      }
      return registro;
    });

    this.setState({ data: arreglo, modalActualizar: false });
  };

  eliminar = (dato) => {
    if (window.confirm("¿Eliminar registro " + dato.nombre + "?")) {
      const arreglo = this.state.data.filter((registro) => registro.id !== dato.id);
      this.setState({ data: arreglo });
    }
  };

  insertar = () => {
    const nuevo = { ...this.state.form };
    nuevo.id = this.state.data.length + 1;

    this.setState({
      data: [...this.state.data, nuevo],
      modalInsertar: false,
    });
  };

  prioridadColor(prioridad) {
    return prioridad === "Alta" ? "danger" : "warning";
  }

  render() {
    return (
      <Container className="mt-5">

        <Card className="shadow-lg">
          <CardBody>

            <div className="d-flex justify-content-between align-items-center mb-4">

              <CardTitle tag="h3">
                📋 Gestión de Contactos
              </CardTitle>

              <Button color="success" onClick={this.mostrarModalInsertar}>
                ➕ Nuevo Contacto
              </Button>

            </div>

            <Table striped hover responsive>

              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Empresa</th>
                  <th>Cargo</th>
                  <th>Correo</th>
                  <th>Prioridad</th>
                  <th>Teléfono</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {this.state.data.map((dato) => (
                  <tr key={dato.id}>

                    <td>{dato.id}</td>
                    <td><strong>{dato.nombre}</strong></td>
                    <td>{dato.empresa}</td>
                    <td>{dato.cargo}</td>
                    <td>{dato.correo}</td>

                    <td>
                      <Badge color={this.prioridadColor(dato.prioridad)}>
                        {dato.prioridad}
                      </Badge>
                    </td>

                    <td>{dato.telefono}</td>

                    <td>

                      <Button
                        size="sm"
                        color="primary"
                        onClick={() => this.mostrarModalActualizar(dato)}
                      >
                        ✏️
                      </Button>{" "}

                      <Button
                        size="sm"
                        color="danger"
                        onClick={() => this.eliminar(dato)}
                      >
                        🗑
                      </Button>

                    </td>

                  </tr>
                ))}
              </tbody>

            </Table>

          </CardBody>
        </Card>

      </Container>
    );
  }
}

export default EmpleadosIA;