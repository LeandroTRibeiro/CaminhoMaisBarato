import { useState, useEffect } from 'react';
import Graph, { seedGraphFromJSON, dijkstra } from '../../utils/graph';
import './RouteCalculator.css';

function RouteCalculator() {
  const [graph, setGraph] = useState(null);
  const [cities, setCities] = useState([]);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [fuelPrice, setFuelPrice] = useState('');
  const [autonomy, setAutonomy] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGraph() {
      const newGraph = new Graph();
      await seedGraphFromJSON(newGraph);
      setGraph(newGraph);
      setCities(newGraph.getVertices().sort());
      setLoading(false);
    }
    loadGraph();
  }, []);

  const handleCalculate = () => {
    if (!origin || !destination || !fuelPrice || !autonomy) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const result = dijkstra(
      graph,
      origin,
      destination,
      parseFloat(fuelPrice),
      parseFloat(autonomy)
    );

    if (result.cost === Infinity || result.path.length === 0) {
      setResult({ error: 'Não existe rota entre as capitais selecionadas!' });
    } else {
      setResult(result);
    }
  };

  if (loading) {
    return <div className="loading">Carregando dados...</div>;
  }

  return (
    <div className="calculator-container">
      <h1>🗺️ Caminho Mais Barato</h1>
      
      <div className="form-container">
        <div className="input-group">
          <label>Capital de Origem:</label>
          <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
            <option value="">Selecione uma capital</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label>Capital de Destino:</label>
          <select value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Selecione uma capital</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label>Preço do Combustível (R$/L):</label>
          <input
            type="number"
            step="0.01"
            value={fuelPrice}
            onChange={(e) => setFuelPrice(e.target.value)}
            placeholder="Ex: 5.50"
          />
        </div>

        <div className="input-group">
          <label>Autonomia (Km/L):</label>
          <input
            type="number"
            step="0.1"
            value={autonomy}
            onChange={(e) => setAutonomy(e.target.value)}
            placeholder="Ex: 12.5"
          />
        </div>

        <button onClick={handleCalculate} className="calculate-btn">
          Calcular Rota
        </button>
      </div>

      {result && (
        <div className="result-container">
          {result.error ? (
            <div className="error">{result.error}</div>
          ) : (
            <>
              <h2>Resultado:</h2>
              <div className="path">
                <strong>Caminho:</strong> {result.path.join(' → ')}
              </div>
              <div className="cost">
                <strong>Custo Total:</strong> R$ {result.cost.toFixed(2)}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default RouteCalculator;