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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */

buildTree(preorder, inorder) {
        const indexMap = new Map();

        for (let i = 0; i < inorder.length; i++) {
            indexMap.set(inorder[i], i);
        }

        let preIndex = 0;

        function build(left, right) {
            if (left > right) return null;

			const rootVal = preorder[preIndex];
			preIndex++;

			const node = new TreeNode(rootVal)
			const rootIndex = indexMap.get(rootVal)

			node.left = build(left, rootIndex -1);
			node.right = build(rootIndex + 1, right);
		
			return node;
        }

        return build(0, inorder.length - 1);
    }
}
