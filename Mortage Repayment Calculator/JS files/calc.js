function calcMortgage(p, annualRate, years) {
    const r = annualRate /100 /12
    const n = years * 12

   if(n === 0 || p === 0) {
        return 0
    } else if(r === 0){
        return p / n
    }

    let M =  p * (r * (1 + r) ** n) / ((1 + r) ** n - 1)
    return M
}

function calcInterestAllocations(p, annualRate, years) {
    const r = annualRate /100 / 12;
    const n = years * 12
    const allocations = []

    const monthlyPay = p * (r * (1 + r) ** n) / ((1 + r) ** n - 1)

    let balance = p

    for (let m = 1; m <= n; m++) {
        const interest = balance * r;
        const principalPaid = monthlyPay - interest;
        balance -= principalPaid

        allocations.push({month: m, interest: interest.toFixed(2)})
    }

    return allocations;
}

export { calcMortgage, calcInterestAllocations }