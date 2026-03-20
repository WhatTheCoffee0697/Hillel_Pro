function checkProbabilityTheory(count) {
    var even = 0;
    var odd = 0;

    for (var i = 0; i < count; i++) {
        var num = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;

        if (num % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }

    var evenPercent = (even / count) * 100;
    var oddPercent = (odd / count) * 100;

    console.log("Кількість згенерованих чисел: " + count);
    console.log("Парних чисел: " + even);
    console.log("Непарних чисел: " + odd);
    console.log("Відсоток парних: " + evenPercent + "%");
    console.log("Відсоток непарних: " + oddPercent + "%");
}

checkProbabilityTheory(1000);