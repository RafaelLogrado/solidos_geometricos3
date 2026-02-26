const Cone = require('./models/Cone')

const cone = new Cone(2,2)

const areaBase = cone.calcularAreaBase()
const geratriz = cone.calcularGeratriz()
const areaLateral = cone.calcularAreaLateral()
console.log(`Área da base: ${areaBase.toFixed(3)}`)
console.log(`Área da lateral: ${areaLateral.toFixed(3)}`)
console.log(`Geratriz: ${geratriz.toFixed(3)}`)