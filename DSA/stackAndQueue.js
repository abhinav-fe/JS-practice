// stack

class Stack{
    #items = [];
    #size =0;
    push(el){
        this.#items.push(el);
        this.#size++
        return this.#size
    }
    pop(){
        this.#size--
        return this.#items.pop()
    }
    peek(){
        return this.#items[this.#size-1];
    }
    isEmpty(){
        return this.#size === 0
    }
    clear(){
        this.#items = [];
        this.#size = 0
        return this.#size
    }
    size(){
        return this.#size
    }
}

/*
const person = new Stack();
console.log(person.push('av'));
console.log(person.peek());
console.log(person.isEmpty());
console.log(person.pop());
console.log(person.isEmpty());
*/

class Queue{
    items = [];
    count = 0;

    enqueue(el){
        this.items.push(el);
        this.count++;
        return this.count;
    }
    dequeue(){
        if(this.count){
            let front = this.items[0];
            this.items.shift();
            this.count--
            return front
        }
        return false
    }
    front(){
        if(this.count){
            return this.items[0]
        }
        return false
    }
    rear(){
        if(this.count){
            return this.items[this.count-1]
        }
        return false
    }
    isEmpty(){
        return this.count === 0
    }
}

const qu1 = new Queue();
console.log(qu1.enqueue(100));
console.log(qu1.enqueue(90));
console.log(qu1.enqueue('av'));
console.log(qu1.dequeue());
console.log(qu1.isEmpty());
console.log(qu1.front());
console.log(qu1.rear());

