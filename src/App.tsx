import "./App.css";

function App() {
  return (
    <div className="app">
      <aside>
        <a href="#">
          <svg className="logo-svg"></svg>
          <h1>Spendamous</h1>
        </a>
        <nav>
          <ul>
            <li className="nav-link">
              <a href="#">
                <svg className="nav-link-svg"></svg>
                Transactions
              </a>
            </li>
            <li className="nav-link">
              <a href="#">
                <svg className="nav-link-svg"></svg>
                Budgets
              </a>
            </li>
            <li className="nav-link">
              <a href="#">
                <svg className="nav-link-svg"></svg>
                Reports
              </a>
            </li>
            <li className="nav-link">
              <a href="#">
                <svg className="nav-link-svg"></svg>
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </aside>
      <main>
        <h2>Dashboard</h2>
        <section className="totals">
          <div className="total-income">
            <svg className="svg-uptrend"></svg>
            <h4>Income</h4>
            <p className="total-income-amount">$5,050</p>
          </div>
          <div className="total-expense">
            <svg className="svg-downtrend"></svg>
            <h4>Expense</h4>
            <p className="total-expense-amount">$603.18</p>
          </div>
          <div className="total-net">
            <svg className="svg-wallet"></svg>
            <h4>Net</h4>
            <p className="total-net-amount">$4,446.82</p>
          </div>
          <div className="total-transactions">
            <h4>Transactions</h4>
            <p className="total-transactions-amount">14</p>
            <p className="total-transactions-all-time">20 all-time</p>
          </div>
        </section>

        <div className="dashboard-graph-content">
          <section className="trend-this-month">
            <h3>Trend this month</h3>
            <a href="#" className="full-reports-link">
              Full reports
            </a>
            <div className="trend-graph"></div>
          </section>
          <section className="spend-by-category">
            <h3>Spend by category</h3>
            <div className="spend-by-category-graph"></div>
          </section>
        </div>

        <section className="recent-transactions">
          <div className="recent-transactions-title">
            <h3>Recent transactions</h3>
            <a href="#">See all --&gt;</a>
          </div>
          <div className="transaction">
            <svg className="category-svg"></svg>
            <div className="transaction-info">
              <h3 className="transaction-category">Groceries</h3>
              <p className="transaction-description">Food & Dining</p>
            </div>
            <div className="transaction-details">
              <p className="transaction-amount">-$42.5</p>
              <p className="transaction-date">May 12, 2026</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
