# 🗺️ Caminho Mais Barato

Aplicação web desenvolvida para calcular a rota de menor custo entre capitais brasileiras, considerando distância, consumo de combustível e pedágios.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.11-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como trabalho acadêmico da disciplina de **Teoria de Grafos** da UNESC (Universidade do Extremo Sul Catarinense). O objetivo é implementar um algoritmo de busca de menor caminho considerando não apenas a distância, mas também custos reais de viagem.

### 🎯 Funcionalidades

- ✅ Cálculo de rota mais econômica entre capitais brasileiras
- ✅ Considera múltiplos fatores: distância, combustível e pedágios
- ✅ Interface intuitiva e responsiva
- ✅ Tratamento de rotas inexistentes
- ✅ Visualização clara do caminho e custo total

## 🧮 Como Funciona

### Estrutura de Dados: Grafo

O projeto utiliza um **Grafo Não Direcionado** implementado através de uma **Lista de Adjacências**:

- **Vértices**: Representam as capitais brasileiras
- **Arestas**: Representam as rodovias que conectam as capitais
- **Pesos das Arestas**: Distâncias em quilômetros
- **Atributo dos Vértices**: Valor do pedágio de cada capital

```javascript
// Exemplo da estrutura
{
  "São Paulo": {
    toll: 40,
    neighbors: [
      { node: "Rio de Janeiro", distance: 429 },
      { node: "Curitiba", distance: 408 }
    ]
  }
}
```

### Algoritmo: Dijkstra Modificado com Heap

O projeto implementa uma versão modificada do **Algoritmo de Dijkstra** utilizando uma **Min-Heap** (fila de prioridade) para otimizar a busca.

#### Fórmula do Custo Total

```
Custo Total = Custo do Combustível + Soma dos Pedágios
```

Onde:

```
Custo do Combustível = (Distância / Autonomia) × Preço do Combustível
```

#### Passo a Passo do Algoritmo

1. **Inicialização**
   - Define o custo de todos os vértices como infinito
   - Define o custo do vértice inicial como 0
   - Insere o vértice inicial na heap

2. **Processamento**
   - Remove o vértice de menor custo da heap
   - Para cada vizinho não visitado:
     - Calcula o custo do combustível: `(distância / autonomia) × preço`
     - Adiciona o pedágio do vizinho
     - Se o custo total for menor que o custo atual do vizinho:
       - Atualiza o custo do vizinho
       - Registra o caminho
       - Insere o vizinho na heap

3. **Reconstrução do Caminho**
   - Após encontrar o destino, reconstrói o caminho percorrido
   - Retorna o caminho e o custo total

#### Exemplo Prático

**Cenário**: Viagem de São Paulo para Rio de Janeiro

**Dados de Entrada**:
- Origem: São Paulo
- Destino: Rio de Janeiro
- Preço do Combustível: R$ 5,50/L
- Autonomia: 12 km/L

**Cálculo**:
```
Distância: 429 km
Combustível necessário: 429 / 12 = 35,75 litros
Custo do combustível: 35,75 × 5,50 = R$ 196,62
Pedágio São Paulo: R$ 40,00
Pedágio Rio de Janeiro: R$ 30,00
Custo Total: R$ 196,62 + R$ 40,00 + R$ 30,00 = R$ 266,62
```

### Min-Heap (Fila de Prioridade)

A **Min-Heap** é uma estrutura de dados em árvore binária onde:
- O pai é sempre menor que seus filhos
- Garante que o elemento de menor custo está sempre no topo
- Operações de inserção e remoção em O(log n)

**Por que usar Heap?**
- Melhora a eficiência do algoritmo
- Complexidade: O((V + E) log V) vs O(V²) sem heap
- Ideal para grafos densos

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação Local

1. **Clone o repositório**
```bash
git clone https://github.com/LeandroTRibeiro/CaminhoMaisBarato.git
cd CaminhoMaisBarato
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 📁 Estrutura do Projeto

```
caminho-mais-barato/
├── public/
│   └── capitais.json          # Dados das capitais e rotas
├── src/
│   ├── components/
│   │   ├── RouteCalculator.jsx    # Componente principal
│   │   └── RouteCalculator.css    # Estilos do componente
│   ├── utils/
│   │   └── graph.js               # Lógica do grafo e Dijkstra
│   ├── App.jsx                    # Componente raiz
│   ├── App.css                    # Estilos globais
│   └── main.jsx                   # Entry point
├── package.json
└── README.md
```

## 🛠️ Tecnologias Utilizadas

- **React**: Biblioteca para construção da interface
- **Vite**: Build tool e dev server
- **JavaScript ES6+**: Linguagem de programação
- **CSS3**: Estilização

## 📊 Dados das Capitais

O arquivo `capitais.json` contém:
- 27 capitais brasileiras
- Distâncias reais entre capitais conectadas
- Valores de pedágio fictícios para fins educacionais

**Observação**: Macapá não possui conexões rodoviárias com outras capitais no dataset.

## 🎓 Conceitos Aplicados

### Teoria de Grafos
- Grafos não direcionados
- Lista de adjacências
- Caminho mínimo
- Algoritmo de Dijkstra

### Estruturas de Dados
- Min-Heap (Priority Queue)
- Map (HashMap)
- Arrays

### Complexidade
- **Tempo**: O((V + E) log V)
  - V = número de vértices (capitais)
  - E = número de arestas (conexões)
- **Espaço**: O(V + E)

## 👨‍💻 Autor

Desenvolvido como trabalho acadêmico para a disciplina de Teoria de Grafos.

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/LeandroTRibeiro">
        <img src="https://github.com/LeandroTRibeiro.png" width="100px;" alt="Leandro Ribeiro"/><br>
        <sub>
          <b>Leandro Thiago Ribeiro</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="#">
        <img src="https://github.com/identicons/amanda.png" width="100px;" alt="Amanda de Jesus"/><br>
        <sub>
          <b>Amanda de Jesus</b>
        </sub>
      </a>
    </td>
  </tr>
</table>

**Professor**: André Faria Ruaro  
**Instituição**: UNESC - Ciência da Computação

## 📝 Licença

Este projeto é de uso educacional.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Adicionar novas funcionalidades

---

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!
