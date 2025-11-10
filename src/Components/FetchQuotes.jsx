import { useEffect, useState } from "react";

function FetchQuotes() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes.slice(0,10)); // only first 10
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []); // empty dependency array = run once on reload

  return (
    <>
      {quotes.map((quote) => (
        <h1 key={quote.id}>{quote.id}. {quote.quote}</h1>
      ))}
    </>
  );
}

export default FetchQuotes;