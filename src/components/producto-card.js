import { LitElement, html, css } from 'lit';

class ProductoCard extends LitElement {
  static properties = {
    productos: { type: Array }
  };

  static styles = css`
    :host {
      display: block;
    }

    .container {
      background: linear-gradient(135deg, #c4410d41 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 40px 20px;
    }

    .header {
      text-align: center;
      color: white;
      margin-bottom: 40px;
    }

    .header h1 {
      font-size: 2.5em;
      text-shadow: 2px 2px 4px rgba(27, 6, 6, 0.3);
      margin-bottom: 10px;
    }

    .header p {
      font-size: 1.1em;
      opacity: 0.9;
    }

    .form-container {
      max-width: 500px;
      margin: 0 auto 40px;
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .form-container h3 {
      color: #1a2141ff;
      margin-bottom: 20px;
      font-weight: bold;
    }

    .form-group {
      margin-bottom: 15px;
    }

    .form-group label {
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 8px;
      display: block;
    }

    .form-group input {
      width: 100%;
      padding: 10px 12px;
      border: 2px solid #ecf0f1;
      border-radius: 6px;
      font-size: 1em;
      transition: border-color 0.3s;
      box-sizing: border-box;
    }

    .form-group input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
    }

    .btn-agregar {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 1.1em;
      font-weight: bold;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .btn-agregar:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }

    .btn-agregar:active {
      transform: translateY(0);
    }

    .ejemplos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }

    /* Estilos para las tarjetas de producto */
    .card {
      border: 2px solid #ecf0f1;
      border-radius: 8px;
      padding: 20px;
      width: 300px;
      background-color: #ffffff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: #2c3e50;
    }

    .card:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      background-color: #f8f9fa;
    }

    .nombre {
      font-size: 1.5em;
      font-weight: bold;
      margin-bottom: 10px;
      color: #3498db;
    }

    .precio-unitario {
      font-size: 0.95em;
      color: #7f8c8d;
      margin-bottom: 15px;
    }

    .precio-unitario strong {
      color: #2c3e50;
      font-size: 1.2em;
    }

    .controles {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
      padding: 10px;
      background-color: #f8f9fa;
      border-radius: 6px;
    }

    .controles button {
      background-color: #3498db;
      color: white;
      border: none;
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1em;
      font-weight: bold;
      transition: all 0.3s ease;
    }

    .controles button:hover {
      background-color: #2980b9;
      transform: scale(1.05);
    }

    .controles button:active {
      transform: scale(0.98);
    }

    .controles button:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
      transform: scale(1);
    }

    .cantidad-display {
      font-size: 1.2em;
      font-weight: bold;
      color: #2c3e50;
      min-width: 40px;
      text-align: center;
    }

    .total {
      border-top: 2px solid #ecf0f1;
      padding-top: 15px;
      font-size: 1.2em;
      font-weight: bold;
      color: #3498db;
      display: flex;
      justify-content: space-between;
    }

    .total-valor {
      font-size: 1.4em;
      color: #27ae60;
    }

    @media (max-width: 768px) {
      .header h1 {
        font-size: 2em;
      }

      .ejemplos {
        grid-template-columns: 1fr;
      }
    }
  `;

  constructor() {
    super();
    this.productos = [
      { nombre: 'Laptop', precio: 500, cantidad: 1 },

    ];
  }

  agregarProducto(e) {
    e.preventDefault();

    const nombre = this.shadowRoot.getElementById('nombreProducto').value.trim();
    const precio = parseFloat(this.shadowRoot.getElementById('precioProducto').value) || 500;

    if (nombre) {
      this.productos = [
        ...this.productos,
        { nombre, precio, cantidad: 1 }
      ];

      this.shadowRoot.getElementById('formularioProducto').reset();
      this.shadowRoot.getElementById('precioProducto').value = 500;
      this.shadowRoot.getElementById('nombreProducto').focus();
    }
  }

  aumentarCantidad(index) {
    this.productos = this.productos.map((producto, i) => 
      i === index ? { ...producto, cantidad: producto.cantidad + 1 } : producto
    );
  }

  disminuirCantidad(index) {
    this.productos = this.productos.map((producto, i) => 
      i === index && producto.cantidad > 1 
        ? { ...producto, cantidad: producto.cantidad - 1 } 
        : producto
    );
  }

  obtenerTotal(producto) {
    return producto.precio * producto.cantidad;
  }

  render() {
    return html`
      <div class="container">
        <div class="header">
          <h1>Examen 2P PIC</h1>
          
        </div>

        <div class="form-container">
          <h3>Agregar Nuevo Producto</h3>
          <form id="formularioProducto" @submit="${this.agregarProducto}">
            <div class="form-group">
              <label for="nombreProducto">Nombre del Producto:</label>
              <input 
                type="text" 
                id="nombreProducto" 
                placeholder="Ej: Audifonos" 
                required
              >
            </div>
            <div class="form-group">
              <label for="precioProducto">Precio Unitario :</label>
              <input 
                type="number" 
                id="precioProducto" 
                placeholder="500" 
                value="500"
                min="0"
                step="0.01"
                required
              >
            </div>
            <button type="submit" class="btn-agregar">+ Agregar Producto</button>
          </form>
        </div>

        <div class="ejemplos">
          ${this.productos.map((producto, index) => html`
            <div class="card">
              <div class="nombre">${producto.nombre}</div>
              <div class="precio-unitario">
                Precio unitario: <strong>$${producto.precio.toFixed(2)}</strong>
              </div>

              <div class="controles">
                <button @click="${() => this.disminuirCantidad(index)}">−</button>
                <div class="cantidad-display">${producto.cantidad}</div>
                <button @click="${() => this.aumentarCantidad(index)}">+</button>
              </div>

              <div class="total">
                <span>Total:</span>
                <span class="total-valor">$${this.obtenerTotal(producto).toFixed(2)}</span>
              </div>
            </div>
          `)}
        </div>
      </div>
    `;
  }
}

customElements.define('producto-card', ProductoCard);
