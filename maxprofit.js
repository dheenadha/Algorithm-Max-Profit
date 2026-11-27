const readline = require("readline");

const buildings = [
    { name: "Theatre", symbol: "T", time: 5, earning: 1500 },
    { name: "Pub", symbol: "P", time: 4, earning: 1000 },
    { name: "Commercial", symbol: "C", time: 10, earning: 2000 }
];

function maxProfit(totalTime) {
    if (isNaN(totalTime) || totalTime <= 0) {
        console.log("\nMax Earnings: 0");
        console.log("\nValid Combinations:\n");
        console.log("  - T: 0, P: 0, C: 0");
        return;
    }

    // dp[t] stores the max earnings possible in t time units
    const dp = new Array(totalTime + 1).fill(0);

    for (let t = 1; t <= totalTime; t++) {
        for (const b of buildings) {
            if (t > b.time) {
                const profit = (t - b.time) * b.earning + dp[t - b.time];
                if (profit > dp[t]) {
                    dp[t] = profit;
                }
            }
        }
    }

    const combinations = [];
    const seen = new Set();

    function backtrack(t, counts) {
        let hasBuilding = false;

        for (const b of buildings) {
            if (t > b.time) {
                const profit = (t - b.time) * b.earning + dp[t - b.time];
                if (profit === dp[t] && dp[t] > 0) {
                    hasBuilding = true;
                    counts[b.symbol]++;
                    backtrack(t - b.time, counts);
                    counts[b.symbol]--;
                }
            }
        }

        if (!hasBuilding) {
            const key = `${counts.T},${counts.P},${counts.C}`;
            if (!seen.has(key)) {
                seen.add(key);
                combinations.push({ ...counts });
            }
        }
    }

    backtrack(totalTime, { T: 0, P: 0, C: 0 });

    console.log(`\nMax Earnings: ${dp[totalTime]}`);
    console.log("\nValid Combinations:\n");
    combinations.forEach((c) => {
        console.log(`  - T: ${c.T}, P: ${c.P}, C: ${c.C}`);
    });
}

const arg = process.argv[2];
if (arg !== undefined) {
    maxProfit(parseInt(arg, 10));
} else {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Enter time: ", (input) => {
        maxProfit(parseInt(input, 10));
        rl.close();
    });
}
