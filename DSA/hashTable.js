class HashTable {
    constructor(size){
        this.table = new Array(size);
        this.size = size
    }

    hash(key){
        let total = 0
        for(let i = 0; i<key.length; i++){
            total += key.charCodeAt(i)
        }
        return total % this.size
    }

    set(key, value){
        const index = this.hash(key)
        // this.table[index] = value
        if(!this.table[index]){
            this.table[index] = [[key, value]]
        }else{
            const isSameKey = this.table[index].find((el) => el[0] === key);
            if(isSameKey){
                this.table[index] = this.table[index].map((el) => {
                    if(el[0] === key) {
                        return [key, value]
                    } else{
                        return el
                    }
                });
            }else{
                this.table[index].push([key, value])
            }
            
        }
    }

    get(key){
        const index = this.hash(key)
        // return this.table[index]
        if(this.table[index]){
            const item = this.table[index].find((el) => el[0] === key)
            if(item) return item[1]
        }
        return undefined
    }

    remove(key){
        const index = this.hash(key)
        // this.table[index] = undefined
        if(this.table[index]){
            const itemIndex = this.table[index].findIndex((el) => el[0]===key)
            this.table[index].splice(itemIndex, 1)
        }
    }

    display(){
        // console.log("table", this.table);
        this.table.forEach((item, index) => {
            console.log(index, item);
        })
    }
}

const myHashTable = new HashTable(20);
myHashTable.set("name", "Abhinav")
myHashTable.set("age", 30)
myHashTable.set("place", "Hyderabad");
// myHashTable.display();
myHashTable.set("place", "bhagalpur");
myHashTable.display();
console.log(myHashTable.get("place"));
console.log(myHashTable.get("age"));
console.log(myHashTable.remove("place"));
myHashTable.display();
console.log(myHashTable.get("age"));
