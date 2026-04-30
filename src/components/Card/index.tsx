import './styles.css';
import carImg from '../../assets/car.png';

export default function Card() {

    return(
        <section className="ct-card-container">
            <div className="ct-card-img-desc">
                <img src={carImg} alt="car red" />
                <p>Lorem ipsum dolor</p>
            </div>
        </section>
    );
}