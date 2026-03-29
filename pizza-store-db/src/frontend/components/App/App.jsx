import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Cart from "../Cart/Cart";
import Restaurants from "../Restaurants/Restaurants";
import RestaurantPage from "../RestaurantPage/RestaurantPage";
import RegisterModal from "../Auth/RegisterModal"
import LoginModal from "../Auth/LoginModal"
import { useState } from 'react'
function App() {

  const [search, setSearch] = useState("");
  
  return (
    <BrowserRouter>
      <Header />

      <main className="main">
        <div className="container">
          <Routes>
            <Route path="/" element={
              <>
                <section className="container-promo">
                  <section className="promo pizza">
                    <h1 className="promo-title">
                      Онлайн-сервис <br />
                      доставки еды на дом
                    </h1>

                    <p className="promo-text">
                      Блюда из любимого ресторана привезет курьер
                      в перчатках, маске и с антисептиком
                    </p>
                  </section>
                </section>

                <section className="restaurants">
                  <div className="section-heading">
                    <h2 className="section-title">Рестораны</h2>
                    <label className="search">
                      <input
                        type="text"
                        className="input input-search"
                        placeholder="Поиск блюд и ресторанов"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="cards cards-restaurants">
                    <Restaurants search={search}/>
                  </div>
                </section>
              </>
            } />
            
            <Route path="/restaurant/:id" element={<RestaurantPage />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;