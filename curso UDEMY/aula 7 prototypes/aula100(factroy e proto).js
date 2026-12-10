function criaPessoa(nome, sobrenome){
    const pessoaPrototype = {
        falar(){
            console.log(`${this.nome} esta falando`)
        },

        comer(){
            console.log(`${this.nome} esta comendo`)
        },

        beber(){
            console.log(`${this.nome} esta bebendo`)
        }
    }

    return Object.create(pessoaPrototype, {
        nome: {value: nome,
            enumerable: true
        },
        sobrenome: {
            value: sobrenome,
            enumerable: true
        }
    })
}

const p1 = criaPessoa("luiz", 'otavio')
console.log(p1)

// ou fazer de outro jeito

const falar = {
    falar(){
            console.log(`${this.nome} esta falando`)
        },
}

const comer = {
    comer(){
            console.log(`${this.nome} esta comendo`)
        },
}

const beber = {
    beber(){
            console.log(`${this.nome} esta bebendo`)
        }
}

const pessoaPrototype = {...falar, ...beber, ...comer} // ou usar assign({}, falar, comer)