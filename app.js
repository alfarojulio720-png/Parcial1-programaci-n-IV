class CalculoPromedio extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <div class="card">
                <form id="formNotas">
                    <label>Nota 1</label>
                    <input type="number" id="nota1" min="0" max="10" required>

                    <label>Nota 2</label>
                    <input type="number" id="nota2" min="0" max="10" required>

                    <label>Nota 3</label>
                    <input type="number" id="nota3" min="0" max="10" required>

                    <label>Tipo de evaluación</label>
                    <select id="tipo">
                        <option value="">Seleccione</option>
                        <option value="regular">Regular</option>
                        <option value="recuperacion">Recuperación</option>
                    </select>

                    <button type="submit">Calcular promedio</button>
                </form>

                <div class="resultado" id="resultado"></div>
            </div>

            <link rel="stylesheet" href="styles.css">
        `;

        this.shadowRoot
            .querySelector("#formNotas")
            .addEventListener("submit", this.calcular.bind(this));
    }

    calcular(event) {
        event.preventDefault();

        const n1 = parseFloat(this.shadowRoot.querySelector("#nota1").value);
        const n2 = parseFloat(this.shadowRoot.querySelector("#nota2").value);
        const n3 = parseFloat(this.shadowRoot.querySelector("#nota3").value);
        const tipo = this.shadowRoot.querySelector("#tipo").value;
        const resultado = this.shadowRoot.querySelector("#resultado");

        if (!tipo) {
            resultado.textContent = "⚠️ Seleccione el tipo de evaluación.";
            resultado.style.color = "red";
            return;
        }

        const promedio = ((n1 + n2 + n3) / 3).toFixed(2);
        const estado = promedio >= 6 ? "Aprobado" : "Reprobado";

        resultado.textContent = `Promedio: ${promedio} | Estado: ${estado}`;
        resultado.style.color = estado === "Aprobado" ? "green" : "red";
    }
}

customElements.define("calculo-promedio", CalculoPromedio);