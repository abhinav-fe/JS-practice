class Node{
    constructor(value){
        this.value = value;
        this.left= null;
        this.right = null;
    }
}

class BinarySearchTree{
    constructor(){
        this.root = null
    }

    isEmpty(){
        return this.root === null
    }

    insert(value){
        const newNode = new Node(value)
        if(this.isEmpty()){
            this.root = newNode
        }else{
            this.insertNode(this.root, newNode)
        }
    }

    insertNode(root, newNode){
        if(newNode.value < root.value){
            if(root.left === null){
                root.left = newNode
            }else{
                this.insertNode(root.left, newNode)
            }
        }else{
            if(root.right === null){
                root.right = newNode
            }else{
                this.insertNode(root.right, newNode)
            }
        }
    }

    search(value, root=this.root){
        console.log("root", root);
        if(!root){
            return false
        }else{
            if(root.value === value){
                return true
            }else if(value < root.value){
                return this.search(value, root.left)
            }else{
                return this.search(value, root.right)
            }
        }
    }

    // DFS Techniques
    // 1. node 2. left 3. right
    preOrder(root=this.root){
        if(root){
            console.log(root.value);
            this.preOrder(root.left)
            this.preOrder(root.right);
        }
    }

    // 1. left 2.node 3. right
    inOrder(root=this.root){
        if(root){
            this.inOrder(root.left)
            console.log(root.value);
            this.inOrder(root.right);
        }
    }

    // 1.left 2. right 3. node
    postOrder(root=this.root){
        if(root){
            this.postOrder(root.left)
            this.postOrder(root.right);
            console.log(root.value);
        }
    }

    // BFS techniques
    // all the node on the same level from left to right and then move down to t=next level
    levelOrder(root=this.root){
        let queue = [];
        queue.push(root)
        while(queue.length){
            let curr = queue.shift();
            console.log(curr.value);
            if(curr.left){
                queue.push(curr.left)
            }
            if(curr.right){
                queue.push(curr.right)
            }
        }
    }

    min(root=this.root){
        if(!root.left){
            return root.value
        }else{
            return this.min(root.left)
        }
    }

    max(root=this.root){
        if(!root.right){
            return root.value
        }else{
            return this.min(root.right)
        }
    }
}

const bst = new BinarySearchTree();
// console.log("isEmpty", bst.isEmpty());
bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(7);
bst.insert(3);
// console.log("isAvailable", bst.search(10));
console.log("----preOrder------------");
bst.preOrder();
console.log("--- inOrder ---------");
bst.inOrder();
console.log("------postOrder------");
bst.postOrder();
console.log("------levelOrder------");
bst.levelOrder();
console.log("------min node------");
console.log(bst.min());
console.log("------max node------");
console.log(bst.max());
