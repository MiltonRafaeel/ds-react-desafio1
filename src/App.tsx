import Card from "./components/Card";
import CardComment from "./components/CardComment";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function App() {

  return (
    <>
      <Header />
      <main className="ct-catalog-main">
        <section id="ct-catalog-section">

          <div className="ct-card-title">
            <p>Venha nos visitar</p>
          </div>

          <div className="ct-catalog-cards-container">
            <Card />
            <Card />
          </div>

          <div className="ct-comments-cards-container">
            <p>O que estao dizendo</p>
            <div>
              <CardComment />
              <CardComment />
              <CardComment />
              <CardComment />
            </div>
          </div> 

          <div className="ct-footer-container">
            <Footer />
          </div>

        </section>
      </main>
    </>
  );
}