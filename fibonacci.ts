function fibonacci(n: number): number {
    if(n ===0) return 0;
    let restult: number[] = [0, 1];
    for(let i = 2; i <= n; i++) {
        const nextvalue = restult[i-1] + restult[i-2];
        restult.push(nextvalue);
    }
    return restult[n];
}