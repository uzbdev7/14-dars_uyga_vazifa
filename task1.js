class BookList {
    constructor(){
        this.books = []
        this.favoriteBook = ""
    }

    addBook(name,author){
        if(!this.books.some(book => book.name == name)){
            this.books.push({name,author})
        
        }else{
            console.log(`${name} nomli kitob mavjud.`)
        }

    }

    setFavoriteBook(name){
    let favorite = this.books.some(book => book.name === name)
    if(favorite){
        this.favoriteBook = name
    }else{
        console.log(`Xatolik: ${name} kitobi ro'yxatda yo'q!`)
     }
    }

    getBookList(){
        if(this.books.length === 0){
            console.log(`Bu list bo'sh`)
        }else{
            for(let key of this.books){
                console.log(`Title:${key.name}, Author:${key.author}`)
            }
        }
    }

    getFavoriteBook(){

        if(this.favoriteBook.length !== 0){
            console.log(`Sizning sevimli kitobingiz:>> ${this.favoriteBook}`)
        }else{
            console.log(`Sizning sevimli kitobingiz mavjud emas:)`)
        }
    }
}

let book1 = new BookList()
book1.addBook("O'tkan kunlar","Abdulla Qodiriy")
book1.addBook("Baxtiyor oila","Shayx Muhammad Soqid Muhammad Yusuf")
book1.addBook("Ilm olish sirlari","Suqrot")
book1.addBook("Mehrobdan chayon","Abdulla Qodiriy")
book1.addBook("Kecha va kunduz","Cho'lpon")
book1.addBook("Ilm olish sirlari","Suqrot")
book1.addBook("Ufq","Odil Yoqubov")

book1.setFavoriteBook('Baxtiyor oila')

book1.getFavoriteBook()

book1.getBookList()
