class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const need = new Map();

        for (const char of t) {
            need.set(char, (need.get(char) || 0) + 1);
        }

        const window = new Map();
        let l = 0;
        const required = need.size;
        let have = 0;
        let minLength = Infinity
        let start = 0;
        for (let r = 0; r < s.length; r++) {
            const char = s[r];

            // 1. Add char to window frequency Map
            window.set(char, (window.get(char) || 0) + 1)

            // 2. Check if this character now meets
            //    its required frequency in need

            if(need.has(char) && window.get(char) === need.get(char)) {
                have++
            }

            while (have === required) {
                const length = r - l + 1;

                if (length < minLength) {
                    minLength = length;
                    start = l;
                }

                const leftChar = s[l];
                window.set(leftChar, window.get(leftChar) - 1);

                if (need.has(leftChar) && window.get(leftChar) < need.get(leftChar)) {
                    have--;
                }

                l++;
            }
        }

        return minLength === Infinity
            ? ""
            : s.substring(start, start + minLength);
    }
}
