import './index.css'
import {Component} from 'react'

import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    selectedEmojis: [],
    emojisPage: true,
    doHide: false,
  }

  emojiClikced = id => {
    const {selectedEmojis} = this.state
    if (selectedEmojis.includes(id)) {
      this.setState(prevState => ({
        emojisPage: false,
        doHide: true,
        topScore:
          prevState.score > prevState.topScore
            ? prevState.score
            : prevState.topScore,
      }))
    } else {
      const {score} = this.state
      if (score === 11) {
        this.setState(prevState => ({
          emojisPage: false,
          doHide: true,
          score: 12,
          topScore: 12,
          selectedEmojis: [...prevState.selectedEmojis, id],
        }))
      } else {
        this.setState(prevState => ({
          selectedEmojis: [...prevState.selectedEmojis, id],
          score: prevState.score + 1,
        }))
      }
    }
  }

  playAgain = () => {
    this.setState({
      emojisPage: true,
      score: 0,
      doHide: false,
      selectedEmojis: [],
    })
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  render() {
    const {emojisPage, score, topScore, doHide} = this.state
    const emojisList = this.shuffledEmojisList()

    return (
      <div className="bg-container">
        <NavBar score={score} topScore={topScore} doHide={doHide} />
        <div className="emojis">
          <ul className="main-container">
            {emojisPage ? (
              emojisList.map(eachEmoji => (
                <EmojiCard
                  emojiItem={eachEmoji}
                  onClick={this.emojiClikced}
                  key={eachEmoji.id}
                />
              ))
            ) : (
              <WinOrLoseCard score={score} playAgain={this.playAgain} />
            )}
          </ul>
        </div>
      </div>
    )
  }
}

export default EmojiGame
