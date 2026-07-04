import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    list: [],
    title: '',
    type: transactionTypeOptions[0].optionId,
    amount: '',
  }

  del = targetId => {
    this.setState(prev => ({
      list: prev.list.filter(each => each.id !== targetId),
    }))
  }

  enterTitle = event => {
    this.setState({title: event.target.value})
  }

  enterAmount = event => {
    this.setState({amount: event.target.value})
  }

  submit = event => {
    event.preventDefault()
    const {title, amount, type} = this.state
    if (title === '' || amount === '') return

    const newObject = {
      id: uuidv4(),
      title,
      amount: parseInt(amount),
      type,
    }

    this.setState(prev => ({
      list: [...prev.list, newObject],
      title: '',
      amount: '',
      type: transactionTypeOptions[0].optionId,
    }))
  }

  optionChange = event => {
    this.setState({type: event.target.value})
  }

  getCalculatedAmounts = () => {
    const {list} = this.state
    let income = 0
    let expense = 0

    list.forEach(each => {
      if (each.type === 'INCOME') {
        income += each.amount
      } else if (each.type === 'EXPENSES') {
        expense += each.amount
      }
    })

    return {income, expense}
  }

  render() {
    const {list, title, amount, type} = this.state

    const {income, expense} = this.getCalculatedAmounts()

    return (
      <div className="container">
        <div className="conatiner-1">
          <h1 className="name">Hi, Richard</h1>
          <p className="name">
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <MoneyDetails income={income} expense={expense} />

        <div className="conatiner-3">
          <form className="form" onSubmit={this.submit}>
            <h1 className="name">Add Transaction</h1>
            <div className="input">
              <label htmlFor="title">TITLE</label>
              <input
                id="title"
                type="text"
                placeholder="TITLE"
                value={title}
                onChange={this.enterTitle}
              />
            </div>
            <div className="input">
              <label htmlFor="amount">AMOUNT</label>
              <input
                value={amount}
                id="amount"
                type="text"
                placeholder="AMOUNT"
                onChange={this.enterAmount}
              />
            </div>
            <div className="input">
              <label htmlFor="type">TYPE</label>
              <select id="type" value={type} onChange={this.optionChange}>
                {transactionTypeOptions.map(each => (
                  <option
                    value={each.optionId}
                    className="option"
                    key={each.optionId}
                  >
                    {each.displayText}
                  </option>
                ))}
              </select>
            </div>
            <button className="add-button" type="submit">
              Add
            </button>
          </form>
          <div className="form">
            <h1 className="name">History</h1>
            <div className="labels">
              <p className="history-label">Title</p>
              <p className="history-label">Amount</p>
              <p className="history-label">Type</p>
            </div>
            <ul className="list">
              {list.map(each => (
                <TransactionItem key={each.id} item={each} del={this.del} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}
export default MoneyManager
