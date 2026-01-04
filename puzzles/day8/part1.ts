import { parseInput } from './parseInput.ts';

type Point = {
  x: number;
  y: number;
  z: number;
};

type BoxPair = {
  boxes: [JunctionBox, JunctionBox];
  distance: number;
}

export const solvePart1 = (input: string, numConnections = 1000) => {
  const points = parseInput(input);
  const junctionBoxes = points.map(point => new JunctionBox(point));

  const sortedPairs = getSortedPairs(junctionBoxes);

  const closestPairs = sortedPairs.slice(0, numConnections);

  const circuits = new Set<Circuit>();

  for (const pair of closestPairs) {
    const [box1, box2] = pair.boxes;

    let box1Circuit = box1.circuit;
    let box2Circuit = box2.circuit;
    
    if (box1Circuit && box2Circuit) {
      if (box1Circuit === box2Circuit) {
        continue;
      }
      // create a new circuit that includes all boxes
      const circuit1Boxes = box1Circuit.boxes;
      const circuit2Boxes = box2Circuit.boxes;
      const newCircuit = new Circuit();
      newCircuit.addBoxes([...circuit1Boxes, ...circuit2Boxes]);
      circuits.delete(box1Circuit);
      circuits.delete(box2Circuit);
      circuits.add(newCircuit);
    } else if (box1Circuit) {
      box1Circuit.addBox(box2);
    } else if (box2Circuit) {
      box2Circuit.addBox(box1);
    } else {
      const newCircuit = new Circuit();
      newCircuit.addBoxes([box1, box2]);
      circuits.add(newCircuit);
    }
  }

  const longestCircuits = [...circuits]
    .sort((a, b) => b.getLength() - a.getLength())
    .slice(0, 3);

  return longestCircuits.reduce((acc, circuit) => acc * circuit.getLength(), 1);
  // return junctionBoxes
};


class JunctionBox {

  x: number;
  y: number;
  z: number;

  circuit: Circuit | null = null;
  isConnected = false;

  constructor(params: Point) {
    this.x = params.x,
    this.y = params.y,
    this.z = params.z
  }

  get id() {
    return `${this.x}-${this.y}-${this.z}`;
  }

  connect(circuit: Circuit) {
    this.circuit = circuit;
    this.isConnected = true;
  }

}

class Circuit {
  boxes: Set<JunctionBox>;

  constructor() {
    this.boxes = new Set();
  }

  addBox(box: JunctionBox) {
    this.boxes.add(box);
    box.connect(this);
  }

  addBoxes(boxes: JunctionBox[]) {
    for (const box of boxes) {
      this.addBox(box);
    }
  }

  getLength() {
    return this.boxes.size;
  }
}

const getSortedPairs = (boxes: JunctionBox[]): BoxPair[] => {
  const pairs: BoxPair[] = [];

  for (let i = 0; i < boxes.length - 1; i++) {
    for (let j = i+1; j < boxes.length; j++) {
      const box1 = boxes[i];
      const box2 = boxes[j];
      const distance = getDistance(box1, box2);
      pairs.push({
        distance,
        boxes: [box1, box2]
      });
    }
  }

  pairs.sort((a, b) => a.distance - b.distance);
  return pairs;
};

const getDistance = (point1: Point, point2: Point) => {
  return Math.sqrt(
    (point1.x - point2.x) ** 2 +
    (point1.y - point2.y) ** 2 +
    (point1.z - point2.z) ** 2
  );
};