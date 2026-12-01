class Solution {
    maxProfit(prices) {
        let l = 0
        let r = 1
        let maxProfit = 0

        while (r < prices.length) {

            if(prices[l] < prices[r]) {
                const profit = prices[r] - prices[l]
                maxProfit = Math.max(maxProfit, profit)
            } else if (prices[l] >= prices[r]) {
                l = r
            }


            r++
        }

        return maxProfit
    }
}