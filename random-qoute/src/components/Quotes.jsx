import React, { useEffect, useState } from 'react'
import axios from "axios"
import './Quote.css'
function Quotes() {
  const [quote,setQuote] = useState([]);

  const fetchQuote = async() => {
      const response = await axios.get(`https://api.adviceslip.com/advice`);
      setQuote(response.data.slip);
      console.log(response.data);
  }

   const shareOnTwitter = () => {
    const tweetText = encodeURIComponent(`"${quote.advice}"`);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;
    window.open(twitterUrl, '_blank');
  };

  useEffect(() => {
      fetchQuote();
  },[])

  return (
    <>
     <div className="quotes-container">
      <div className="quote-card">
        <h1>💡 Quotes Generator</h1>
        <p className="quote-text">"{quote.advice}"</p>
        
        <div className="button-group">
          <button onClick={fetchQuote}>Get New Quote</button>
          <button className="twitter-btn" onClick={shareOnTwitter}>Share on Twitter</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Quotes
