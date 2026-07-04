import './index.css'

const MoneyDetails = props => {
  const {income, expense} = props
  return (
    <div className="MoneyDetails">
      <div className="balance item">
        <div className="img-balance img-container">
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
          />
        </div>
        <div className="text">
          <p className="money-name">Your Balance</p>
          <p data-testid="balanceAmount" className="rs">
            Rs {income - expense}
          </p>
        </div>
      </div>
      <div className="income item">
        <div className="img-income img-container">
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
          />
        </div>
        <div className="text">
          <p className="money-name">Your Income</p>
          <p data-testid="incomeAmount" className="rs">
            Rs {income}
          </p>
        </div>
      </div>
      <div className="expense item">
        <div className="img-expense img-container">
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
          />
        </div>
        <div className="text">
          <p className="money-name">Your Expenses</p>
          <p data-testid="expensesAmount" className="rs">
            Rs {expense}
          </p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails
