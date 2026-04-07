import { Beer, MapPin, Clock, Award, Droplet, ThumbsUp, MessageCircle, Cigarette, Cookie } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      <header className="bg-gradient-to-r from-gray-900 to-black text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/WhatsApp_Image_2026-04-07_at_23.35.31.jpeg" alt="Алина" className="h-14 w-14 rounded-full object-cover shadow-md border-2 border-yellow-400" />
            <h1 className="text-2xl font-bold text-yellow-400">Алина</h1>
          </div>
          <a
            href="https://wa.me/77716430181"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-2 rounded-full font-bold hover:bg-yellow-300 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-yellow-50 to-amber-50 opacity-70"></div>
        <div className="absolute top-10 left-10 opacity-10 animate-float">
          <Beer className="w-64 h-64 text-yellow-600 rotate-12" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-10 animate-float-slow">
          <Beer className="w-48 h-48 text-yellow-600 -rotate-12" />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-5 animate-spin-slow">
          <Beer className="w-32 h-32 text-amber-500" />
        </div>
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-3xl flex flex-col md:flex-row items-center gap-8">
            <img src="/WhatsApp_Image_2026-04-07_at_23.35.31.jpeg" alt="Алина" className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl border-4 border-yellow-400 flex-shrink-0" />
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Свежее разливное пиво в Шымкенте
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Широкий выбор сортов пива на любой вкус. Всегда свежее, всегда качественное.
                Приходите и наслаждайтесь настоящим вкусом!
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Наши контакты
                </a>
                <a
                  href="#assortment"
                  className="bg-black text-yellow-400 px-8 py-4 rounded-lg font-bold hover:bg-gray-900 transition-all duration-300 shadow-lg border-2 border-yellow-400"
                >
                  Ассортимент
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 animate-float">
            <Beer className="w-16 h-16 text-yellow-400" />
          </div>
          <div className="absolute top-40 right-32 animate-float-slow">
            <Beer className="w-12 h-12 text-yellow-500" />
          </div>
          <div className="absolute bottom-32 left-1/3 animate-float delay-200">
            <Beer className="w-14 h-14 text-amber-400" />
          </div>
          <div className="absolute bottom-40 right-1/4 animate-float delay-100">
            <Cookie className="w-10 h-10 text-yellow-500" />
          </div>
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-white to-yellow-50 border-2 border-yellow-400">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Высокое качество</h3>
              <p className="text-gray-600 leading-relaxed">
                Только проверенные поставщики и свежее пиво премиального качества
              </p>
            </div>

            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-white to-yellow-50 border-2 border-yellow-400">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Droplet className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Свежесть</h3>
              <p className="text-gray-600 leading-relaxed">
                Регулярное обновление ассортимента, всегда свежее разливное пиво
              </p>
            </div>

            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-white to-yellow-50 border-2 border-yellow-400">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <ThumbsUp className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Лучшие цены</h3>
              <p className="text-gray-600 leading-relaxed">
                Доступные цены на весь ассортимент без ущерба для качества
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="assortment" className="py-20 bg-gradient-to-b from-yellow-50 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-20 -mr-48 -mt-48 animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-20 -ml-48 -mb-48 animate-float delay-200"></div>
        <div className="absolute top-20 left-1/4 opacity-5 animate-float delay-100">
          <Cigarette className="w-20 h-20 text-yellow-600" />
        </div>
        <div className="absolute bottom-20 right-1/3 opacity-5 animate-float-slow">
          <Cookie className="w-16 h-16 text-amber-600" />
        </div>
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Наш ассортимент</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Большой выбор товаров на любой вкус</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Светлое', desc: 'Классическое светлое пиво с мягким вкусом', icon: Beer },
              { name: 'Темное', desc: 'Насыщенное темное пиво с карамельными нотками', icon: Beer },
              { name: 'Пшеничное', desc: 'Освежающее пшеничное пиво с цитрусовым ароматом', icon: Beer },
              { name: 'Фильтрованное', desc: 'Чистое фильтрованное пиво высшего качества', icon: Beer },
              { name: 'Нефильтрованное', desc: 'Живое пиво с насыщенным вкусом', icon: Beer },
              { name: 'Крафтовое', desc: 'Эксклюзивные крафтовые сорта', icon: Beer },
              { name: 'Импортное', desc: 'Лучшие сорта из Европы', icon: Beer },
              { name: 'Безалкогольное', desc: 'Для тех, кто за рулем', icon: Beer },
              { name: 'Табак', desc: 'Широкий ассортимент табачной продукции', icon: Cigarette },
              { name: 'Сухарики', desc: 'Разнообразные вкусы сухариков к пиву', icon: Cookie },
              { name: 'Чипсы', desc: 'Любимые чипсы разных производителей', icon: Cookie },
              { name: 'Чечил', desc: 'Свежий сырный чечил', icon: Cookie }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-yellow-400 hover:scale-105 hover:rotate-1"
                >
                  <IconComponent className="w-12 h-12 text-yellow-500 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-10 left-10 opacity-5 animate-float">
          <MessageCircle className="w-24 h-24 text-green-500" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-5 animate-float-slow delay-200">
          <MapPin className="w-20 h-20 text-yellow-500" />
        </div>
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Контакты и режим работы</h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg border-2 border-yellow-400">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Адрес</h3>
                  <p className="text-gray-700 text-lg">улица Камысты 7/1, Шымкент</p>
                  <p className="text-gray-600">Магазин разливного пива "Алина"</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-yellow-400 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Режим работы</h3>
                  <p className="text-gray-700 text-lg">Ежедневно</p>
                  <p className="text-gray-600">с 10:00 до 23:00</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg border-2 border-yellow-400">
              <div className="flex items-start gap-4">
                <div className="bg-green-500 p-3 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">WhatsApp</h3>
                  <a
                    href="https://wa.me/77716430181"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl font-bold text-gray-900 hover:text-green-600 transition-colors duration-300 block mb-2"
                  >
                    +7 (771) 643-01-81
                  </a>
                  <p className="text-gray-600 mb-6">Напишите нам для консультации и заказа</p>
                  <a
                    href="https://wa.me/77716430181"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Открыть WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-5 left-10 animate-bounce">
            <Beer className="w-8 h-8 text-yellow-400" />
          </div>
          <div className="absolute top-10 right-20 animate-pulse">
            <Beer className="w-6 h-6 text-yellow-400" />
          </div>
          <div className="absolute bottom-5 left-1/4 animate-bounce delay-200">
            <Beer className="w-7 h-7 text-yellow-400" />
          </div>
          <div className="absolute bottom-10 right-1/3 animate-pulse delay-100">
            <Beer className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/WhatsApp_Image_2026-04-07_at_23.35.31.jpeg" alt="Алина" className="h-16 w-16 rounded-full object-cover border-4 border-yellow-400 shadow-lg" />
            <p className="text-2xl font-bold text-yellow-400">Магазин разливного пива "Алина"</p>
          </div>
          <p className="text-gray-300 text-lg mb-2">улица Камысты 7/1, Шымкент</p>
          <p className="text-yellow-400 font-semibold mt-4">Качество, свежесть, доступные цены</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
