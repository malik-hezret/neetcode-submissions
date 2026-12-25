class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

class PrefixTree {
    constructor() {
        this.root = new TrieNode();
    }
    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root;

        for(const char of word){
            if(!node.children.get(char)){
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char);
        }

        node.isEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this.root;

        for(const char of word){
            if(!node.children.get(char)){
                return false
            }
            node = node.children.get(char);
        }

        return node.isEnd;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this.root;

        for(const char of prefix){
            if(!node.children.get(char)){
                return false
            }
            node = node.children.get(char);
        }

        return true;
    }
}
