type Row = {
  date: string;
  description: string;
  amount: string;
  matchedTo: string;
  status: "Matched" | "Posted" | "Exception";
};

/* Sample export for one client file. The client name is replaced, per the
   brief's asset rules. Rows are the product's actual output format: a
   transaction is matched, posted, or queued as an exception. Nothing else. */
const ROWS: Row[] = [
  { date: "Nov 03", description: "SYSCO FOODS #4417", amount: "-2,314.08", matchedTo: "Bill 1187, Sysco", status: "Matched" },
  { date: "Nov 03", description: "Square deposits, Nov 02", amount: "1,872.44", matchedTo: "Sales, Square clearing", status: "Posted" },
  { date: "Nov 04", description: "SHELL OIL 57442", amount: "-64.20", matchedTo: "Vehicle fuel, van 2", status: "Matched" },
  { date: "Nov 05", description: "Payroll, Gusto", amount: "-6,940.15", matchedTo: "Payroll expense, Nov 1 to 15", status: "Posted" },
  { date: "Nov 06", description: "AMZN MKTP US*2K", amount: "-118.73", matchedTo: "No receipt on file", status: "Exception" },
  { date: "Nov 07", description: "City water and sewer", amount: "-212.60", matchedTo: "Utilities, water", status: "Matched" },
  { date: "Nov 08", description: "US FOODS #2093", amount: "-1,540.92", matchedTo: "Bill 1190, US Foods", status: "Matched" },
  { date: "Nov 10", description: "Square deposits, Nov 09", amount: "2,205.31", matchedTo: "Sales, Square clearing", status: "Posted" },
  { date: "Nov 11", description: "Transfer to savings", amount: "-5,000.00", matchedTo: "Internal transfer, acct 2210", status: "Matched" },
  { date: "Nov 12", description: "CHECK 1043", amount: "-850.00", matchedTo: "Payee not identified", status: "Exception" },
  { date: "Nov 13", description: "Comcast business", amount: "-149.99", matchedTo: "Utilities, internet", status: "Matched" },
  { date: "Nov 14", description: "Rent, November", amount: "-3,200.00", matchedTo: "Rent expense, unit B", status: "Posted" },
];

export default function ReconTable() {
  return (
    <figure className="recon">
      <div className="table-scroll" tabIndex={0} aria-label="Sample reconciliation table, scrollable">
        <table className="data-table">
          <caption>
            Client file: a neighborhood bakery, November close. Showing 12 of
            214 transactions.
          </caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Transaction</th>
              <th scope="col" className="num">Amount</th>
              <th scope="col">Matched to</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr key={i}>
                <td className="mono">{row.date}</td>
                <td>{row.description}</td>
                <td className="num mono">{row.amount}</td>
                <td>{row.matchedTo}</td>
                <td>
                  <span className={`chip chip-${row.status.toLowerCase()}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5}>
                File total: <span className="mono">206</span> of{" "}
                <span className="mono">214</span> matched or posted.{" "}
                <span className="mono">8</span> exceptions queued for review.
                Nothing was forced to fit.
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <figcaption>
        The product's output, shown as it is. A bookkeeping firm does not need
        a rendering of the work. It needs the work.
      </figcaption>
    </figure>
  );
}
