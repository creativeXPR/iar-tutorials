import { useEffect, useState } from "react";
import TutorialCarousel from "../components/tutorials/TutorialCarousel";
import { subscribeTutorials } from "../firebase/tutorials";

export default function HomePage() {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeTutorials(
      (data) => {
        setTutorials(data);
        setLoading(false);
      },
      { onlyPublished: true }
    );
    return unsubscribe;
  }, []);

  if (loading) return null;

  return <TutorialCarousel tutorials={tutorials} />;
}
