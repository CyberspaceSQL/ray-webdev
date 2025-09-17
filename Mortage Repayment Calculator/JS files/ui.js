import { calcInterestAllocations } from "./calc.js"

function renderRepayment(leftPane, monthly, total, calcType) {
    leftPane.innerHTML = 
    `<div class='post-left-pane'>
    <div class='result-cont'>
    <h3 class='result-head'>Your results</h3>
    <p class='result-doc'>Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayments" again.</p>
    </div>

    <div class='mth-repay'>
        <p class='mth-repay-desc'>Your monthly ${calcType}</p>
        <p class='mth-price'>₦${monthly.toFixed(2)}</p>
        <hr/>
        <p class='mth-repay-desc'>Total you'll repay over the term</p>
        <p class='total-pay'>₦${total.toFixed(2)}</p>
    </div>
    </div>`

}

function renderInterest(leftPane, monthly, total, calcType) {
    leftPane.innerHTML = 
    `<div class='post-left-pane'>
    <div class='result-cont'>
    <h3 class='result-head'>Your results</h3>
    <p class='result-doc'>Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayments" again.</p>
    </div>

    <div class='mth-repay'>
        <p class='mth-repay-desc'>Your average monthly ${calcType}</p>
        <p class='mth-price'>₦${monthly.toFixed(2)}</p>
        <hr/>
        <p class='mth-repay-desc'>Total you'll repay over the term</p>
        <p class='total-pay'>₦${total.toFixed(2)}</p>
    </div>
    </div>`
}

function renderAllocations(leftPane, allocations) {
    let rows = ""
    allocations.forEach((a, i) => { 
    rows +=`
        <tr>
            <th scope='row'>${a.month}</th>
            <td>₦${Number(a.interest).toLocaleString()}</td>
        </tr>`
    });


    leftPane.innerHTML = 
    `<div>
        <div class='table-decor, table-container'>
            <table>
            <caption>Interest Monthly Allocations</caption>
            <thead>
                <tr>
                    <th>Months</th>
                    <th scope="col">Interest Allocations</th>
                </tr>
            </thead>
            <tbody>
                ${rows}       
            </tbody>
        </table>
    </div>

    <button class='export-btn'>Export as CSV file</button>
</div>`

const exportBtn = leftPane.querySelector(".export-btn");
exportBtn.addEventListener("click", () => exportToCSV(allocations));
}

function exportToCSV(allocations, filename = "allocations.csv") {
    
    const header = ["Month", "Interest"];
    const rows = allocations.map(a => [a.month, a.interest]);


    const csvContent = [header, ...rows]
        .map(e => e.join(",")) 
        .join("\n");

    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


export { renderRepayment, renderInterest, renderAllocations };

