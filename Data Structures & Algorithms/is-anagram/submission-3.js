class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        let map = {};

        // count characters of s
        for (let char of s) {
            map[char] = (map[char] || 0) + 1;
        }
        console.log(map);

        // subtract using t
        for (let char of t) {
            if (!map[char]) return false;
            map[char]--;
        }

        return true;
    }
}
