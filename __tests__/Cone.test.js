const Cone = require('../models/Cone.js')

describe('Testes da versão 1.0.0 - sólidos geométricos', ()=>{
    test('Teste unitário da área da base', ()=>{
        // Ab = pi.r²
        const cone = new Cone(2,2)
        const resultado = 12.566
        expect(cone.calcularAreaBase()).toBeCloseTo(resultado, 3)
    })
    test('Teste unitário da Geratriz', ()=>{
        // G = sqrt(h² + r²)
        const cone = new Cone(2,2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBeCloseTo(resultado, 3)
    })
    test('Teste unitário da Área Lateral', ()=>{
        // Al = pi.r.G
        const cone = new Cone(2,2)
        const resultado = 17.772
        expect(cone.calcularAreaLateral()).toBeCloseTo(resultado, 3)
    })
    test('Teste unitário da Área Total', ()=>{
        // At = pi.r.(G.r)
        const cone = new Cone(2,2)
        const resultado = 30.338
        expect(cone.calcularAreaTotal()).toBeCloseTo(resultado, 3)
    })
    test('Teste unitário do Volume', ()=>{
        // V = (1/3).Ab.h
        const cone = new Cone(2,2)
        const resultado = 8.378
        expect(cone.calcularVolume()).toBeCloseTo(resultado, 3)
    })
})