import './index.css'

const NavBar = props => {
  const {score, topScore, doHide} = props

  return (
    <div className="navbar-container">
      <div className="navbar-left-container">
        <img
          className="logo"
          alt="emoji logo"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
        />
        <h1 className="game-name">Emoji Game</h1>
      </div>
      {doHide ? null : (
        <div className="navbar-right-container">
          <p className="score">Score: {score}</p>
          <p className="top-score">Top Score: {topScore}</p>
        </div>
      )}
    </div>
  )
}

export default NavBar
