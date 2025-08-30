class BankAccount{
    constructor(ownerName,cardNumber){
        this.ownerName = ownerName
        this.balance = 0
        this.cardNumber = cardNumber
    }

    deposit(amount){
        this.balance += amount
        console.log(`Sizning hisobingiz ${amount}$ ga to'ldirildi.`)
    }

    withdraw(money){
        if(this.balance >= money){
            this.balance -= money
            console.log(`Siz hisobingizdan ${money}$ yechib oldingiz.`)
        }else{
            console.log(`Siz ushbu amaliyotni bajarish uchun hisobingizda mablag' yetarli emas.. `)
            
        }
    }

    showBalance(){
        console.log("<<<<Jami hisobingizdagi summa:>>>>")
        console.log(`Sizning hisobingizda: ${this.balance}$ mavjud..`)

    }
   
}

let user1 = new BankAccount("Axrorbek",860000045167788)
user1.deposit(400)
user1.withdraw(399)
user1.deposit(200)
user1.deposit(1200)
user1.showBalance()
user1.withdraw(3990)
