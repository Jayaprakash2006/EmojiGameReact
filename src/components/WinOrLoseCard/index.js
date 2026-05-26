import './index.css'

const WinOrLoseCard = props => {
  const {score, playAgain} = props

  const onClick = () => {
    playAgain()
  }

  const imgUrl =
    score === 12
      ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const wonOrLose = score === 12

  return (
    <div className="win-lose-container">
      <div className="win-lose-left-container">
        {wonOrLose ? (
          <h1 className="win-lose-heading">You Won</h1>
        ) : (
          <h1 className="win-lose-heading">You Lose</h1>
        )}
        {wonOrLose ? (
          <p className="win-lose-score-heading">Best Score</p>
        ) : (
          <p className="win-lose-score-heading">Score</p>
        )}
        {wonOrLose ? (
          <p className="win-lose-score">12/12</p>
        ) : (
          <p className="win-lose-score">{score}/12</p>
        )}

        <button type="button" onClick={onClick} className="play-again">
          Play Again
        </button>
      </div>
      <div className="win-lose-right-container">
        <img alt="win or lose" className="win-lose-image" src={imgUrl} />
      </div>
    </div>
  )
}
export default WinOrLoseCard
