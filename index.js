const scene = new THREE.Scene();   

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    100
)

const geometry = new THREE.BoxGeometry(5,3,10)
const material = new THREE.MeshBasicMaterial({color: "blue", })
const cube = new THREE.Mesh(geometry,material)

scene.add(cube)
camera.position.z = 10

const canvas = document.querySelector("canvas")

const renderer = new THREE.WebGLRenderer({canvas : canvas})
renderer.setSize(window.innerWidth,window.innerHeight)


function animation(){
    window.requestAnimationFrame(animation)
    cube.rotation.x += 0.01
    // cube.rotation.y += 0.009
    cube.rotation.z += 0.002
    renderer.render(scene , camera)
}
renderer.render(scene , camera)


animation()



