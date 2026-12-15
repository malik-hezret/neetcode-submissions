/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        // 1. Both nodes are null → true
        if(!p && !q) return true

        // 2. Only one node is null → false
        if(!p || !q) return false

        // 3. Node values are different → false
        if(p.val !== q.val) return false

        // Recursive calls come afterward
        const left = this.isSameTree(p.left, q.left);
        const right = this.isSameTree(p.right, q.right);
        
        return left && right;
    }
}
