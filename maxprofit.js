const readline = require("readline");

const buildings = {
    t: { name: "Theatre", time: 5, earning: 1500 },
    p: { name: "Pub", time: 4, earning: 1000 },
    c: { name: "Commercial", time: 10, earning: 2000 }
};

function maxProfit(totalTime) {
    let maxProfit = 0;
    let results = [];

    function explore(currentTime, counts, profit) {

        if (profit > maxProfit) {
            maxProfit = profit;
            results = [ { ...counts } ];
        } else if (profit === maxProfit) {
            results.push({ ...counts });
        }
        // Loop through all buildings
        for (let key in buildings) {
            let b = buildings[key];

            if (currentTime + b.time <= totalTime) {
                let newTime = currentTime + b.time;
                let earning = (totalTime - newTime) * b.earning;

                let newCounts = { ...counts };
                newCounts[key]++;

                explore(newTime, newCounts, profit + earning);
            }
        }
    }

    explore(0, { t: 0, p: 0, c: 0 }, 0);

    console.log("\nMax Profit: $" + maxProfit);
    console.log("Solutions:");

    results.forEach((r, i) => {
        console.log(
            `${i + 1}. T: ${r.t}, P: ${r.p}, C: ${r.c}`
        );
    });
}

// Input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter time: ", (input) => {
    maxProfit(parseInt(input));
    rl.close();
});