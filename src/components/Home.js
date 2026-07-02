import { Link } from "react-router-dom";

import banner from "../images/food-banner.png";

import "../styles/Home.css";

function Home(){

    return(

        <div className="home">

            <img
                src={banner}
                alt="Food Banner"
                className="banner"
            />

            <div className="home-content">

                <h1>
                    Welcome to Food Fiesta 🍽️
                </h1>

                <p>

                    Delicious food delivered fresh to your doorstep.

                </p>

                <p>

                    Burgers • Pizza • Sandwiches • Desserts • Drinks

                </p>

                <Link to="/menu">

                    <button>

                        Explore Menu

                    </button>

                </Link>

            </div>

        </div>

    );

}

export default Home;