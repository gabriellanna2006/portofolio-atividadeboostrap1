import React, { useState } from 'react';
import {
  LayoutDashboard,
  Settings,
  BarChart3,
  FileText,
  Calendar,
  Mail,
  Layers,
  Menu,
  User,
  Bell,
  MessageSquare,
  Search,
  Home,
  TrendingUp,
  TrendingDown,
  Activity,
  ShoppingCart,
  Users,
  ThumbsUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const salesData = [
  { month: 'Jan', sales: 45000, cost: 30000 },
  { month: 'Fev', sales: 52000, cost: 32000 },
  { month: 'Mar', sales: 48000, cost: 31000 },
  { month: 'Abr', sales: 61000, cost: 35000 },
  { month: 'Mai', sales: 75000, cost: 40000 },
  { month: 'Jun', sales: 68000, cost: 38000 },
  { month: 'Jul', sales: 82000, cost: 42000 },
];

const visitorData = [
  { country: 'Brasil', visitors: 8390 },
  { country: 'EUA', visitors: 6420 },
  { country: 'Portugal', visitors: 4830 },
  { country: 'Espanha', visitors: 3250 },
  { country: 'Argentina', visitors: 2890 },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      title: 'CPU Traffic',
      value: '90%',
      icon: Activity,
      bgColor: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
    },
    {
      title: 'Curtidas',
      value: '41,410',
      icon: ThumbsUp,
      bgColor: 'from-red-500 to-red-600',
      textColor: 'text-red-600',
    },
    {
      title: 'Vendas',
      value: '760',
      icon: ShoppingCart,
      bgColor: 'from-green-500 to-green-600',
      textColor: 'text-green-600',
    },
    {
      title: 'Novos Membros',
      value: '2,000',
      icon: Users,
      bgColor: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600',
    },
  ];

  const goals = [
    { name: 'Adicionar Produtos ao Carrinho', progress: 85, target: 160, color: 'bg-blue-500' },
    { name: 'Finalizar Compra', progress: 75, target: 160, color: 'bg-red-500' },
    { name: 'Visitar Página Premium', progress: 90, target: 440, color: 'bg-green-500' },
    { name: 'Enviar Consultas', progress: 52, target: 260, color: 'bg-orange-500' },
  ];

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: LayoutDashboard, label: 'Dashboard v1' },
    { icon: LayoutDashboard, label: 'Dashboard v2' },
    { icon: Layers, label: 'Opções de Layout', badge: '1' },
    { icon: BarChart3, label: 'Widgets', badge: 'NEW' },
    { icon: BarChart3, label: 'Gráficos' },
    { icon: Layers, label: 'Elementos UI' },
    { icon: FileText, label: 'Formulários' },
    { icon: FileText, label: 'Tabelas' },
    { icon: Calendar, label: 'Calendário', badge: '6' },
    { icon: Mail, label: 'Mailbox', badge: '8' },
    { icon: Layers, label: 'Exemplos' },
    { icon: Layers, label: 'Multinível' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="sidebar fixed left-0 top-0 h-screen z-40 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}">
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white hover:text-blue-400 transition-colors">
            <LayoutDashboard className="w-8 h-8" />
            <span style={{ fontFamily: 'Space Grotesk, sans-serif' }}>AdminLTE</span>
          </Link>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
              AP
            </div>
            <div>
              <p className="font-semibold text-white">Alexander Pierce</p>
              <div className="flex items-center gap-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                Online
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Pesquisar..."
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-1 overflow-y-auto scrollbar-thin h-[calc(100vh-300px)]">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase mb-4">NAVEGAÇÃO</p>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`sidebar-item ${item.active ? 'active' : ''}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  item.badge === 'NEW'
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              <Home className="w-5 h-5" />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"></span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                AP
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:block">Alexander Pierce</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Dashboard <span className="text-gray-400 text-lg">Versão 2.0</span>
            </h1>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
              <Home className="w-4 h-4" />
              <span>Home</span>
              <span>/</span>
              <span className="text-gray-900 font-medium">Dashboard</span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className="stat-card overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-0">
                  <div className="flex">
                    <div className={`w-24 bg-gradient-to-br ${stat.bgColor} flex items-center justify-center`}>
                      <stat.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="flex-1 p-6">
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Sales Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Relatório Mensal</span>
                  <div className="text-sm text-gray-500">Vendas: 1 Jan, 2014 - 30 Jul, 2014</div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.1} />
                      </linearGradient>
                      <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#cbd5e1" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#cbd5e1" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Area type="monotone" dataKey="cost" stroke="#cbd5e1" fillOpacity={1} fill="url(#colorCost)" />
                    <Area type="monotone" dataKey="sales" stroke="hsl(217, 91%, 60%)" fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>

                {/* Stats Summary */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-green-600 mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>17%</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">R$ 35.210,43</p>
                    <p className="text-sm text-gray-500">RECEITA TOTAL</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-orange-600 mb-1">
                      <TrendingDown className="w-4 h-4" />
                      <span>6%</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">R$ 10.390,90</p>
                    <p className="text-sm text-gray-500">CUSTO TOTAL</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-green-600 mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>20%</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">R$ 24.813,53</p>
                    <p className="text-sm text-gray-500">LUCRO TOTAL</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-red-600 mb-1">
                      <TrendingDown className="w-4 h-4" />
                      <span>18%</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">1200</p>
                    <p className="text-sm text-gray-500">CONCLUSÕES DE METAS</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Conclusão de Metas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {goals.map((goal, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-700">{goal.name}</p>
                      <p className="text-sm font-bold text-gray-900">{goal.target}/200</p>
                    </div>
                    <Progress value={goal.progress} className="h-3" indicatorClassName={goal.color} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Visitors Report */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Relatório de Visitantes</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={visitorData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" stroke="#6b7280" />
                    <YAxis dataKey="country" type="category" stroke="#6b7280" />
                    <Tooltip />
                    <Bar dataKey="visitors" fill="hsl(142, 71%, 45%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Inventory Cards */}
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-90 mb-2">Inventário</p>
                      <p className="text-4xl font-bold">5,200</p>
                    </div>
                    <ShoppingCart className="w-12 h-12 opacity-80" />
                  </div>
                  <p className="text-sm opacity-90">50% aumento em 30 dias</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-90 mb-2">Menções</p>
                      <p className="text-4xl font-bold">8,500</p>
                    </div>
                    <MessageSquare className="w-12 h-12 opacity-80" />
                  </div>
                  <p className="text-sm opacity-90">+25% este mês</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Dashboard;