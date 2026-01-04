import { parseInput } from './parseInput.ts';

import process from 'process';

type Point = {
  x: number;
  y: number;
  z: number;
};

type BoxPair = {
  boxes: [JunctionBox, JunctionBox];
  distance: number;
}

export const solvePart2 = (input: string) => {
  const points = parseInput(input);
  console.log('memory before', process.memoryUsage());
  const junctionBoxes = points.map(point => new JunctionBox(point));
  
  const sortedPairs = getSortedPairs(junctionBoxes);
  console.log('sorted pairs length', sortedPairs.length);
  console.log('memory after', process.memoryUsage());
  
  const circuits = new Set<Circuit>();

  let result = 0;

  for (const pair of sortedPairs) {
    const [box1, box2] = pair.boxes;

    let box1Circuit = box1.circuit;
    let box2Circuit = box2.circuit;

    let circuit: Circuit;
    
    if (box1Circuit && box2Circuit) {
      if (box1Circuit === box2Circuit) {
        continue;
      }
      // create a new circuit that includes all boxes
      const circuit1Boxes = box1Circuit.boxes;
      const circuit2Boxes = box2Circuit.boxes;
      circuit = new Circuit();
      circuit.addBoxes([...circuit1Boxes, ...circuit2Boxes]);
      circuits.delete(box1Circuit);
      circuits.delete(box2Circuit);
      circuits.add(circuit);
    } else if (box1Circuit) {
      circuit = box1Circuit;
      circuit.addBox(box2);
    } else if (box2Circuit) {
      circuit = box2Circuit;
      circuit.addBox(box1);
    } else {
      circuit = new Circuit();
      circuit.addBoxes([box1, box2]);
      circuits.add(circuit);
    }

    // check circuit's length, and stop if it has all boxes
    if (circuit.getLength() === junctionBoxes.length) {
      result = box1.x * box2.x;
      break;
    }
  }

  return result;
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