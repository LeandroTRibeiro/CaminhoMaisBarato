class Graph {
    constructor() {
      this.adjacencyList = new Map();
    }
  
    // Adiciona um vértice (capital)
    addVertex(vertex, toll) {
      if (!this.adjacencyList.has(vertex)) {
        this.adjacencyList.set(vertex, { toll: toll, neighbors: [] });
      }
    }
  
    // Adiciona uma aresta (conexão entre capitais)
    addEdge(vertex1, vertex2, distance) {
      if (this.adjacencyList.has(vertex1) && this.adjacencyList.has(vertex2)) {
        this.adjacencyList.get(vertex1).neighbors.push({ node: vertex2, distance });
        this.adjacencyList.get(vertex2).neighbors.push({ node: vertex1, distance });
      }
    }
  
    // Retorna todos os vértices
    getVertices() {
      return Array.from(this.adjacencyList.keys());
    }
  
    // Mostra o grafo
    show() {
      for (let [vertex, data] of this.adjacencyList) {
        const neighbors = data.neighbors.map(n => `${n.node} (${n.distance}km)`).join(', ');
        console.log(`${vertex} [Pedágio: R$${data.toll}] -> ${neighbors}`);
      }
    }
  }

  // Função para carregar dados do JSON e popular o grafo
export async function seedGraphFromJSON(graph) {
    try {
      const response = await fetch('/capitais.json');
      const data = await response.json();
  
      // Primeiro, adiciona todos os vértices
      data.forEach(item => {
        const cityName = Object.keys(item)[0];
        const cityData = item[cityName];
        graph.addVertex(cityName, cityData.toll);
      });
  
      // Depois, adiciona todas as arestas
      data.forEach(item => {
        const cityName = Object.keys(item)[0];
        const cityData = item[cityName];
        
        Object.entries(cityData.neighbors).forEach(([neighbor, distance]) => {
          graph.addEdge(cityName, neighbor, distance);
        });
      });
  
      return graph;
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      return null;
    }
  }

  // Classe para o MinHeap (fila de prioridade)
class MinHeap {
    constructor() {
      this.heap = [];
    }
  
    push(node) {
      this.heap.push(node);
      this.bubbleUp();
    }
  
    pop() {
      if (this.heap.length === 0) return null;
      if (this.heap.length === 1) return this.heap.pop();
      
      const min = this.heap[0];
      this.heap[0] = this.heap.pop();
      this.bubbleDown();
      return min;
    }
  
    bubbleUp() {
      let index = this.heap.length - 1;
      while (index > 0) {
        let parentIndex = Math.floor((index - 1) / 2);
        if (this.heap[index].cost >= this.heap[parentIndex].cost) break;
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      }
    }
  
    bubbleDown() {
      let index = 0;
      const length = this.heap.length;
      
      while (true) {
        let leftChild = 2 * index + 1;
        let rightChild = 2 * index + 2;
        let smallest = index;
  
        if (leftChild < length && this.heap[leftChild].cost < this.heap[smallest].cost) {
          smallest = leftChild;
        }
        if (rightChild < length && this.heap[rightChild].cost < this.heap[smallest].cost) {
          smallest = rightChild;
        }
        if (smallest === index) break;
  
        [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
        index = smallest;
      }
    }
  
    isEmpty() {
      return this.heap.length === 0;
    }
  }
  
  // Algoritmo de Dijkstra modificado
  export function dijkstra(graph, start, end, fuelPrice, autonomy) {
    const distances = new Map();
    const previous = new Map();
    const heap = new MinHeap();
  
    // Inicializa distâncias
    for (let vertex of graph.adjacencyList.keys()) {
      distances.set(vertex, Infinity);
      previous.set(vertex, null);
    }
    distances.set(start, 0);
  
    heap.push({ node: start, cost: 0 });
  
    while (!heap.isEmpty()) {
      const { node: currentNode, cost: currentCost } = heap.pop();
  
      if (currentNode === end) break;
      if (currentCost > distances.get(currentNode)) continue;
  
      const currentData = graph.adjacencyList.get(currentNode);
  
      for (let neighbor of currentData.neighbors) {
        // Calcula o custo: (distância / autonomia) * preço combustível + pedágio do vizinho
        const fuelCost = (neighbor.distance / autonomy) * fuelPrice;
        const neighborToll = graph.adjacencyList.get(neighbor.node).toll;
        const totalCost = currentCost + fuelCost + neighborToll;
  
        if (totalCost < distances.get(neighbor.node)) {
          distances.set(neighbor.node, totalCost);
          previous.set(neighbor.node, currentNode);
          heap.push({ node: neighbor.node, cost: totalCost });
        }
      }
    }
  
    // Reconstrói o caminho
    const path = [];
    let current = end;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current);
    }
  
    // Se não há caminho
    if (path.length === 1 && path[0] !== start) {
      return { path: [], cost: Infinity };
    }
  
    return { path, cost: distances.get(end) };
  }
  
  export default Graph;