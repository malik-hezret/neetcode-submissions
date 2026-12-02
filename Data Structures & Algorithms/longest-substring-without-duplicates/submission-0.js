class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0;
        let res = 0;
        const seen = new Set();

        for (let r = 0; r < s.length; r++) {
            // Shrink while current character is duplicated
            while (seen.has(s[r])) {
                seen.delete(s[l]);
                l++;
            }

            // Add current character
            seen.add(s[r]);

            // Update maximum length
            res = Math.max(res, r - l + 1);
        }

        return res;
    }
}
