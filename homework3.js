function pow(x, y) {
    if (y === 0) {
        console.log(1);
        return 1;
    } else if (x === 0) {
        console.log(0);
        return 0;
    } else if (y > 0) {
        let total = 1;
        for (let i = 0; i < y; i++) {
            total = total * x;
        }
        console.log(total);
        return total;
    } else if (y < 0) {
        let total = 1;
        for (let i = 0; i < -y; i++) {
            total = total * x;
        }
        console.log(1 / total);
        return 1 / total;
    }
}

pow(2, 3);


