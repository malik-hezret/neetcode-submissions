/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */


class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        let slow = head
		let fast = head

		while(fast && fast.next) {
			slow = slow.next;
			fast = fast.next.next;
		}

		const second = slow.next;
		slow.next = null;


		let prev = null;
		let curr = second;

		while(curr) {
			const temp = curr.next;
			curr.next = prev;
			prev = curr;
			curr = temp;
		}

		let first = head;
		let secondHead = prev;

		while(secondHead){
			const temp1 = first.next;
			first.next = secondHead;
	
			const temp2 = secondHead.next;
			secondHead.next = temp1;

			first = temp1;
			secondHead = temp2;
		}	
    }
}

