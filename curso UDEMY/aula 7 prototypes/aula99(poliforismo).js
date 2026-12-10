function Conta(agencia, conta, saldo){
    this.agencia = agencia
    this.conta = conta
    this.saldo = saldo
}

Conta.prototype.sacar = function(valor){
    if(this.saldo < valor) {
        console.log('Saldo Insuficiente!' + this.saldo)
        this.verSaldo()
        return
    }

    this.saldo -= valor
   
}
Conta.prototype.depositar = function(valor){
    this.saldo +=valor
    this.verSaldo()
}
Conta.prototype.verSaldo = function(){ 
  console.log(`Ag/C: ${this.agencia}/${this.conta} Saldo: R$ ${this.saldo.toFixed(2)}`)
}

const conta01 = new Conta(11, 22, 10)


function CC(agencia, conta, saldo, limte){
    Conta.call(this, agencia, conta, saldo)// herda os dados
    this.limte = limte
}
CC.prototype = Object.create(Conta.prototype)//herda os metodos
CC.prototype.constructor = CC

CC.prototype.sacar = function(valor){
    if(valor > (this.limte + this.saldo)) {
        console.log(`Saldo Insuficiente:' ${this.saldo}`)
       
        return
    }

    this.saldo -= valor
    this.verSaldo()
}


function CP(agencia, conta, saldo){
    Conta.call(this, agencia, conta, saldo)
    
}
CP.prototype = Object.create(Conta.prototype)
CP.prototype.constructor = CP


const cc = new CC(11, 22, 0, 100)
cc.depositar(10)
cc.sacar(110)
cc.sacar(1)

console.log()

const cp = new CP(12, 33, 0)
cp.depositar(10)
cp.sacar(10)
cp.sacar(1)