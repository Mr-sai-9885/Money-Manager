import './index.css'

const TransactionItem = props => {
  const {item, del} = props
  const {title, amount, type, id} = item
  const deleteClick = () => {
    del(id)
  }
  const displaytext = type === 'INCOME' ? 'Income' : 'Expenses'
  return (
    <li className="transaction-item">
      <p className="history-p">{title}</p>
      <p className="history-p">Rs{amount}</p>
      <p className="history-p">{displaytext}</p>
      <button
        data-testid="delete"
        type="button"
        className="del-button"
        onClick={deleteClick}
      >
        <img
          className="del-img"
          src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          alt="delete"
        />
      </button>
    </li>
  )
}
export default TransactionItem
