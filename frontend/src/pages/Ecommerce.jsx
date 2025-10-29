import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Heart,
  Search,
  Star,
  Home,
  ArrowLeft,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast, Toaster } from 'sonner';

const products = [
  {
    id: 1,
    name: 'Produto - 1017',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: false,
  },
  {
    id: 2,
    name: 'Produto - 1012',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: false,
  },
  {
    id: 3,
    name: 'Produto - 1003',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: false,
  },
  {
    id: 4,
    name: 'Cadastro de Produto Fictício',
    subtitle: 'Demonstração Climba Commerce',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 46.90,
    pricePix: 44.55,
    exclusive: false,
  },
  {
    id: 5,
    name: 'Produto - 1017',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: true,
  },
  {
    id: 6,
    name: 'Produto - 1012',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: false,
  },
  {
    id: 7,
    name: 'Produto - 1003',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 44.90,
    pricePix: 42.65,
    exclusive: false,
  },
  {
    id: 8,
    name: 'Cadastro de Produto Fictício',
    subtitle: 'Demonstração Climba Commerce',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop',
    rating: 5,
    priceCart: 46.90,
    pricePix: 44.55,
    exclusive: false,
  },
];

const Ecommerce = () => {
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 3,
    minutes: 42,
    seconds: 34,
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (product) => {
    setCartCount(cartCount + 1);
    toast.success(`${product.name} adicionado ao carrinho!`, {
      description: `Total: R$ ${product.priceCart.toFixed(2)}`,
      duration: 2000,
    });
  };

  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter((id) => id !== productId));
      toast.info('Removido dos favoritos');
    } else {
      setFavorites([...favorites, productId]);
      toast.success('Adicionado aos favoritos!', {
        icon: '❤️',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="text-2xl lg:text-3xl font-bold">
              <span className="text-gray-900">logo</span>
              <span className="text-orange-600">da</span>
              <span className="text-gray-900">loja</span>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8 hidden md:block">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Busque pelo produto que você desejar"
                  className="pr-12 h-12 border-gray-300"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Cart Icon */}
            <div className="relative">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="mt-4 md:hidden">
            <div className="relative">
              <Input
                type="text"
                placeholder="Busque pelo produto que você desejar"
                className="pr-12 border-gray-300"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2">
                <Search className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.slice(0, 4).map((product, index) => (
            <Card key={product.id} className="product-card group" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="product-image-wrapper relative aspect-square">
                  {product.exclusive && (
                    <Badge className="absolute top-3 left-3 z-10 bg-green-500 hover:bg-green-600 text-white font-semibold">
                      Exclusivo
                    </Badge>
                  )}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(product.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity"></div>
                </div>

                {/* Product Info */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-base mb-1">
                      {product.name}
                    </h3>
                    {product.subtitle && (
                      <p className="text-sm text-gray-500">{product.subtitle}</p>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">
                      R$ {product.priceCart.toFixed(2).replace('.', ',')} no cartão
                    </p>
                    <p className="text-lg font-bold text-green-600">
                      R$ {product.pricePix.toFixed(2).replace('.', ',')} no pix
                    </p>
                  </div>

                  {/* Buy Button */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="btn-comprar"
                  >
                    COMPRAR
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ofertas do Dia Section */}
        <div className="my-16">
          <div className="bg-black text-white rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl lg:text-3xl font-bold">OFERTAS DO DIA</h2>
                <button className="text-sm underline hover:no-underline transition-all">
                  VER TODOS
                </button>
              </div>

              {/* Countdown Timer */}
              <div className="flex gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[70px] text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide opacity-80">Dias</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[70px] text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide opacity-80">Horas</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[70px] text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide opacity-80">Minutos</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 min-w-[70px] text-center">
                  <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide opacity-80">Segundos</div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Row of Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(4).map((product, index) => (
              <Card key={product.id} className="product-card group" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-0">
                  {/* Product Image */}
                  <div className="product-image-wrapper relative aspect-square">
                    {product.exclusive && (
                      <Badge className="absolute top-3 left-3 z-10 bg-green-500 hover:bg-green-600 text-white font-semibold">
                        Exclusivo
                      </Badge>
                    )}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(product.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity"></div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-base mb-1">
                        {product.name}
                      </h3>
                      {product.subtitle && (
                        <p className="text-sm text-gray-500">{product.subtitle}</p>
                      )}
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1">
                      {[...Array(product.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    {/* Price */}
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600">
                        R$ {product.priceCart.toFixed(2).replace('.', ',')} no cartão
                      </p>
                      <p className="text-lg font-bold text-green-600">
                        R$ {product.pricePix.toFixed(2).replace('.', ',')} no pix
                      </p>
                    </div>

                    {/* Buy Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-comprar"
                    >
                      COMPRAR
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                <span className="text-white">logo</span>
                <span className="text-orange-600">da</span>
                <span className="text-white">loja</span>
              </h3>
              <p className="text-gray-400 text-sm">
                A melhor loja online para suas compras. Qualidade e preço justo.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Institucional</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Sobre Nós</li>
                <li className="hover:text-white cursor-pointer transition-colors">Trabalhe Conosco</li>
                <li className="hover:text-white cursor-pointer transition-colors">Política de Privacidade</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Atendimento</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Central de Ajuda</li>
                <li className="hover:text-white cursor-pointer transition-colors">Trocas e Devoluções</li>
                <li className="hover:text-white cursor-pointer transition-colors">Fale Conosco</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Formas de Pagamento</h4>
              <p className="text-gray-400 text-sm">
                Cartão de crédito, débito, PIX e boleto bancário
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 LogoDaLoja. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Ecommerce;