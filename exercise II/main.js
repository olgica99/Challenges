// 2. Make a new object - cube with the help of a constructor. In it write
// methods for calculating area and perimeter.
// - Enter the size of the sides of the cube with the help of a prompt.
// Call on this object the appropriate methods for calculating the
// area and perimeter, which will print the results in a console.

let cube = prompt('Please enter the size of the sides of the cube')
function cubeSize(_cube) {
    this.size = _cube

    this.calculateArea = () => {
         console.log(`The area of the cube is ${(this.size * this.size) * 6} `);

    }

    this.calculatePerimetar = () => {
        console.log(`The perimetar of the cube is ${this.size * 12} `);
    }
  
}
const result = new cubeSize(cube);
result.calculateArea();
result.calculatePerimetar();