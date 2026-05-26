import './index.css'

const EmojiCard = props => {
  const {emojiItem, onClick} = props
  const {id, emojiUrl, emojiName} = emojiItem

  const emojiClick = () => {
    onClick(id)
  }

  return (
    <li className="emoji-container">
      <button className="btn" type="button" onClick={emojiClick}>
        <img className="emoji-image" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard

/* {
    id: 4,
    emojiName: 'Laughing face with hand in front of mouth',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-laughing-with-hand-infront-mouth-img.png',
  } */
