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
} from "reactstrap";

const data = [
  { id: 1, nombre: "Jorge Carranza", empresa: "Tec", cargo: "Gerente", correo: "jorge.carranza@tec.com", prioridad: "Alta", telefono: "555-1234" },
  { id: 2, nombre: "Ramon Velez", empresa: "Banorte", cargo: "Supervisor", correo: "ramon.velez@banorte.com", prioridad: "Media", telefono: "555-5678" },
  { id: 3, nombre: "Hugo Sanchez", empresa: "Real Madrid", cargo: "Jugador", correo: "hugo.sanchez@realmadrid.com", prioridad: "Alta", telefono: "555-9012" },
  { id: 4, nombre: "Rafael Marquez", empresa: "Barcelona", cargo: "Jugador", correo: "rafael.marquez@barcelona.com", prioridad: "Alta", telefono: "555-3456" },
  { id: 5, nombre: "Carlos Alcaraz", empresa: "Mallorca", cargo: "Jugador", correo: "carlos.alcaraz@mallorca.com", prioridad: "Media", telefono: "555-7890" },
  { id: 6, nombre: "N. Djokovic", empresa: "Serbia", cargo: "Jugador", correo: "n.djokovic@serbia.com", prioridad: "Alta", telefono: "555-2345" },
  { id: 7, nombre: "Sergio Perez", empresa: "Cadillac", cargo: "Gerente", correo: "sergio.perez@cadillac.com", prioridad: "Alta", telefono: "555-6789" },
  { id: 8, nombre: "Max Verstappen", empresa: "Oracle Red Bull Racing", cargo: "Piloto", correo: "max.verstappen@oracleredbullracing.com", prioridad: "Alta", telefono: "555-0123" },
  { id: 9, nombre: "Carlos Sainz", empresa: "Williams Racing", cargo: "Piloto", correo: "carlos.sainz@williamsracing.com", prioridad: "Media", telefono: "555-4567" },
];

class Empleados extends React.Component {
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

  // ====== MODALES ======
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
      form: { id: "", nombre: "", empresa: "", cargo: "", correo: "", prioridad: "", telefono: "" }, // limpia el form al abrir insertar
    });
  };

  cerrarModalInsertar = () => {
    this.setState({ modalInsertar: false });
  };

  // ====== INPUTS ======
  handleChange = (e) => {
    this.setState({
      form: {
        ...this.state.form,
        [e.target.name]: e.target.value,
      },
    });
  };

  // ====== CRUD ======
  editar = (dato) => {
    const arreglo = this.state.data.map((registro) => {
      if (dato.id === registro.id) {
        return { ...registro, nombre: dato.nombre, empresa: dato.empresa, cargo: dato.cargo, correo: dato.correo, prioridad: dato.prioridad, telefono: dato.telefono };
      }
      return registro;
    });

    this.setState({ data: arreglo, modalActualizar: false });
  };

  eliminar = (dato) => {
    const opcion = window.confirm(
      "¿Estás seguro que deseas eliminar el elemento " + dato.id + "?"
    );

    if (opcion === true) {
      const arreglo = this.state.data.filter((registro) => registro.id !== dato.id);
      this.setState({ data: arreglo, modalActualizar: false });
    }
  };

  insertar = () => {
    const valorNuevo = { ...this.state.form };
    valorNuevo.id = this.state.data.length + 1;

    const lista = [...this.state.data, valorNuevo];

    this.setState({
      data: lista,
      modalInsertar: false,
      form: { id: "", nombre: "", empresa: "", cargo: "", correo: "", prioridad: "", telefono: ""},
    });
  };

  // ====== UI ======
  render() {
    return (
      <>
        <Container>
          <br />
          <Button color="success" onClick={this.mostrarModalInsertar}>
            Crear
          </Button>
          <br />
          <br />

          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Empresa</th>
                <th>Cargo</th>
                <th>Correo</th>
                <th>Prioridad</th>
                <th>Teléfono</th>
                <th>Acción</th>
              </tr>
            </thead>

            <tbody>
              {this.state.data.map((dato) => (
                <tr key={dato.id}>
                  <td>{dato.id}</td>
                  <td>{dato.nombre}</td>
                  <td>{dato.empresa}</td>
                  <td>{dato.cargo}</td>
                  <td>{dato.correo}</td>
                  <td>{dato.prioridad}</td>
                  <td>{dato.telefono}</td>
                  <td>
                    <Button
                      color="primary"
                      onClick={() => this.mostrarModalActualizar(dato)}
                    >
                      Editar
                    </Button>{" "}
                    <Button color="danger" onClick={() => this.eliminar(dato)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Container>

        {/* ====== MODAL INSERTAR ====== */}
        <Modal isOpen={this.state.modalInsertar}>
          <ModalHeader>
            <div>
              <h3>Insertar nombre</h3>
            </div>
          </ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>Id: </label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={this.state.data.length + 1}
              />
            </FormGroup>

            <FormGroup>
              <label>Nombre: </label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Empresa: </label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Cargo: </label>
              <input
                className="form-control"
                name="cargo"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Correo: </label>
              <input
                className="form-control"
                name="correo"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Prioridad: </label>
              <input
                className="form-control"
                name="prioridad"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>
            <FormGroup>
              <label>Teléfono: </label>
              <input
                className="form-control"
                name="telefono"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

          </ModalBody>

          <ModalFooter>
            <Button color="primary" onClick={this.insertar}>
              Insertar
            </Button>
            <Button className="btn btn-danger" onClick={this.cerrarModalInsertar}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>

        {/* ====== MODAL EDITAR ====== */}
        <Modal isOpen={this.state.modalActualizar}>
          <ModalHeader>
            <div>
              <h3>Editar Registro</h3>
            </div>
          </ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>Id:</label>
              <input
                className="form-control"
                readOnly
                type="text"
                value={this.state.form.id}
              />
            </FormGroup>

            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.nombre}
              />
            </FormGroup>

            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.empresa}
              />
            </FormGroup>

            <FormGroup>
              <label>Cargo:</label>
              <input
                className="form-control"
                name="cargo"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.cargo}
                />
            </FormGroup>
            <FormGroup>
              <label>Correo:</label>
              <input
                className="form-control"
                name="correo"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.correo}
              />
            </FormGroup>
            <FormGroup>
              <label>Prioridad:</label>
              <input
                className="form-control"
                name="prioridad"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.prioridad}
              />
            </FormGroup>
            <FormGroup>
              <label>Teléfono:</label>
              <input
                className="form-control"
                name="telefono"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.telefono}
              />
            </FormGroup>

          </ModalBody>

          <ModalFooter>
            <Button color="primary" onClick={() => this.editar(this.state.form)}>
              Editar
            </Button>
            <Button color="danger" onClick={this.cerrarModalActualizar}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
      </>
    );
  }
}

export default Empleados;