import { useEffect, useState } from "react";
import Card from "../components/Card";
import { getCards, deleteCard } from "../services/api";

export default function CardList() {
  /* TODO: Complete the CardList page
    - display a list of cards (use the Card component to display each card)
    - delete button calling handleDelete with the card object
    - handle loading, busy, and error states
    - style as a grid UI */
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCards = async () => {
            try {
                const data = await getCards();
                setCards(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCards();
    }, []);

    const handleDelete = async (card) => {
        try {
            await deleteCard(card.id);
            setCards(cards.filter(c => c.id !== card.id));
        } catch (err) {
            setError(err.message);
        }
    };

  return <main>
    {loading && <p>Loading...</p>}
    {error && <p>Error: {error}</p>}
    {!loading && !error && (
      <div className="card-grid">
        {cards.map(card => (
          <Card key={card.id} card={card} onDelete={handleDelete} />
        ))}
      </div>
    )}
  </main>;
}