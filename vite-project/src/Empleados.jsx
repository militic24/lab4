import React from "react";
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
  Input,
  Badge,
} from "reactstrap";

const dataInicial = [
  { id: 1, nombre: "Jorge Carranza", empresa: "Tec", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 2, nombre: "Ramon Velez", empresa: "Banorte", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 3, nombre: "Hugo Sanchez", empresa: "Real Madrid", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 4, nombre: "Rafael Marquez", empresa: "Barcelona", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 5, nombre: "Carlos Alcaraz", empresa: "Mallorca", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 6, nombre: "N. Djokovic", empresa: "Serbia", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 7, nombre: "Sergio Perez", empresa: "Cadillac", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 8, nombre: "Max Verstapen", empresa: "Oracle Red Bull Racing", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" },
  { id: 9, nombre: "Carlos Sainz", empresa: "Williams Racing", edad: "20", rol: "Analista", correo: "a01800972@tec.mx" }
];

class Empleados extends React.Component {
  state = {
    data: dataInicial,
    busqueda: "",
    modalActualizar: false,
    modalInsertar: false,
    form: {
      id: "",
      nombre: "",
      empresa: "",
      edad: "",
      rol: "",
      correo: ""
    }
  };

  mostrarModalActualizar = (dato) => {
    this.setState({
      form: { ...dato },
      modalActualizar: true,
    });
  };

  cerrarModalActualizar = () => {
    this.setState({ modalActualizar: false });
  };

  mostrarModalInsertar = () => {
    this.setState({
      form: {
        id: "",
        nombre: "",
        empresa: "",
        edad: "",
        rol: "",
        correo: ""
      },
      modalInsertar: true,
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

  handleSearch = (e) => {
    this.setState({ busqueda: e.target.value });
  };

  insertar = () => {
    const valorNuevo = { ...this.state.form };
    valorNuevo.id = this.state.data.length
      ? this.state.data[this.state.data.length - 1].id + 1
      : 1;

    const lista = [...this.state.data, valorNuevo];

    this.setState({
      data: lista,
      modalInsertar: false,
      form: {
        id: "",
        nombre: "",
        empresa: "",
        edad: "",
        rol: "",
        correo: ""
      }
    });
  };

  editar = (dato) => {
    const arreglo = this.state.data.map((registro) =>
      registro.id === dato.id
        ? {
            ...registro,
            nombre: dato.nombre,
            empresa: dato.empresa,
            edad: dato.edad,
            rol: dato.rol,
            correo: dato.correo
          }
        : registro
    );

    this.setState({
      data: arreglo,
      modalActualizar: false
    });
  };

  eliminar = (dato) => {
    const opcion = window.confirm(
      `¿Seguro que deseas eliminar el empleado ${dato.nombre}?`
    );

    if (!opcion) return;

    const arreglo = this.state.data.filter(
      (registro) => registro.id !== dato.id
    );

    this.setState({ data: arreglo });
  };

  getBadgeColor = (rol) => {
    if (rol.toLowerCase().includes("analista")) return "info";
    if (rol.toLowerCase().includes("gerente")) return "success";
    if (rol.toLowerCase().includes("admin")) return "dark";
    return "secondary";
  };

  render() {
    const datosFiltrados = this.state.data.filter((dato) =>
      dato.nombre.toLowerCase().includes(this.state.busqueda.toLowerCase()) ||
      dato.empresa.toLowerCase().includes(this.state.busqueda.toLowerCase()) ||
      dato.rol.toLowerCase().includes(this.state.busqueda.toLowerCase())
    );

    return (
      <>
        <Container className="mt-4">
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
              color: "white",
              borderRadius: "18px",
              padding: "24px",
              marginBottom: "25px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
            }}
          >
            <h2 style={{ margin: 0 }}>Sistema de Gestión de Empleados</h2>
            <p style={{ margin: "8px 0 0 0" }}>
              Administra empleados, edita registros y consulta información rápidamente.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px"
            }}
          >
            <Button color="success" onClick={this.mostrarModalInsertar}>
              Crear Empleado
            </Button>

            <div
              style={{
                background: "#f8f9fa",
                border: "1px solid #dee2e6",
                borderRadius: "12px",
                padding: "10px 16px",
                fontWeight: "bold"
              }}
            >
              Total de empleados: {this.state.data.length}
            </div>
          </div>

          <FormGroup style={{ maxWidth: "350px", marginBottom: "20px" }}>
            <Input
              type="text"
              placeholder="Buscar por nombre, empresa o rol..."
              value={this.state.busqueda}
              onChange={this.handleSearch}
            />
          </FormGroup>

          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "12px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
            }}
          >
            <Table responsive hover>
              <thead style={{ backgroundColor: "#f1f5f9" }}>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Empresa</th>
                  <th>Edad</th>
                  <th>Rol</th>
                  <th>Correo</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {datosFiltrados.map((dato) => (
                  <tr key={dato.id}>
                    <td>{dato.id}</td>

                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            background: "#2563eb",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold"
                          }}
                        >
                          {dato.nombre.charAt(0)}
                        </span>
                        {dato.nombre}
                      </div>
                    </td>

                    <td>{dato.empresa}</td>
                    <td>{dato.edad}</td>
                    <td>
                      <Badge color={this.getBadgeColor(dato.rol)} pill>
                        {dato.rol}
                      </Badge>
                    </td>
                    <td>{dato.correo}</td>

                    <td>
                      <Button
  outline
  color="primary"
  size="sm"
  style={{
    borderRadius: "20px",
    padding: "5px 12px",
    marginRight: "6px",
    fontWeight: "500"
  }}
  onClick={() => this.mostrarModalActualizar(dato)}
>
  ✏ Editar
</Button>

<Button
  outline
  color="danger"
  size="sm"
  style={{
    borderRadius: "20px",
    padding: "5px 12px",
    fontWeight: "500"
  }}
  onClick={() => this.eliminar(dato)}
>
  🗑 Eliminar
</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            {datosFiltrados.length === 0 && (
              <p style={{ textAlign: "center", marginTop: "15px", color: "#6b7280" }}>
                No se encontraron empleados.
              </p>
            )}
          </div>
        </Container>

        <Modal isOpen={this.state.modalInsertar}>
          <ModalHeader>Insertar Empleado</ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>Nombre:</label>
              <input
                className="form-control"
                name="nombre"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Empresa:</label>
              <input
                className="form-control"
                name="empresa"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Edad:</label>
              <input
                className="form-control"
                name="edad"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Rol:</label>
              <input
                className="form-control"
                name="rol"
                type="text"
                onChange={this.handleChange}
              />
            </FormGroup>

            <FormGroup>
              <label>Correo:</label>
              <input
                className="form-control"
                name="correo"
                type="email"
                onChange={this.handleChange}
              />
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button color="primary" onClick={this.insertar}>
              Insertar
            </Button>
            <Button color="danger" onClick={this.cerrarModalInsertar}>
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>

        <Modal isOpen={this.state.modalActualizar}>
          <ModalHeader>Editar Empleado</ModalHeader>

          <ModalBody>
            <FormGroup>
              <label>ID:</label>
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
              <label>Edad:</label>
              <input
                className="form-control"
                name="edad"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.edad}
              />
            </FormGroup>

            <FormGroup>
              <label>Rol:</label>
              <input
                className="form-control"
                name="rol"
                type="text"
                onChange={this.handleChange}
                value={this.state.form.rol}
              />
            </FormGroup>

            <FormGroup>
              <label>Correo:</label>
              <input
                className="form-control"
                name="correo"
                type="email"
                onChange={this.handleChange}
                value={this.state.form.correo}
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