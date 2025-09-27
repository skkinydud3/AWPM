import React, { useState, useEffect } from 'react'
import PWABadge from './PWABadge.jsx'
import './App.css'

const MOTO_DATA = [
  {
    id: 1,
    name: 'Ducati Panigale V4',
    image:
      'https://images.ctfassets.net/8zlbnewncp6f/3E1s5ccAbthvdC4CGEl23t/6497b7856829bb5b08f71fdb065273b8/ducati-panigale-v4-plano-lateral.png?w=500&h=500&fit=pad&fm=webp&q=95',
    description: 'La superbike por excelencia. Potencia y diseño italiano.',
  },
  {
    id: 2,
    name: 'BMW S 1000 RR',
    image:
      'https://images.ctfassets.net/8zlbnewncp6f/5v0ONmcBvvDbo3YkLAkZbv/2c8df0cf7c7cf97920959fd5f92d12b8/motocicleta-bmw-s-1000-rr-plano-general-lateral__1_.jpg?w=500&h=500&fit=pad&fm=webp&q=95',
    description: 'Ingeniería alemana para un rendimiento superior en pista.',
  },
  {
    id: 3,
    name: 'Kawasaki Ninja H2',
    image:
      'https://images.squarespace-cdn.com/content/v1/639bda5c64492137de0500b9/1695318667437-H0UTRDNVVW8XPDFFB1OB/889aec03-3df0-4b84-911a-9da806ae7455.jpg',
    description: 'La única hipermoto de producción con supercargador.',
  },
  {
    id: 4,
    name: 'Yamaha YZF-R1M',
    image: 'https://www.yamaha-motor.com.mx/assets/images/motorcycles/thumbnails/yzf-r7-2024.jpg',
    description: 'Tecnología de MotoGP para la calle y el circuito.',
  },
  {
    id: 5,
    name: 'Honda CBR1000RR-R',
    image: 'https://www.honda.mx/web/img/motorcycles/models/supersport/cbr1000rr-r-fireblade/colors/rojo.png',
    description: 'Potencia total y control absoluto, nacida para competir.',
  },
  {
    id: 6,
    name: 'Aprilia Brutalle 1000RR',
    image: 'https://dlgmotoart.com/cdn/shop/files/7_8fc82e59-fc6f-4c43-bf74-c378a101c0e2.jpg?v=1692318718',
    description: 'El resultado de la experiencia en el Campeonato del Mundo de SBK.',
  },
]

function Header({ title }) {
  return (
    <header className="bg-dark text-white p-4 mb-4 text-center rounded-bottom shadow">
      <h1 className="display-4">{title}</h1>
      <p className="lead">Elige tu próxima aventura sobre dos ruedas</p>
    </header>
  )
}

function Footer({ year }) {
  return (
    <footer className="bg-dark text-white text-center p-3 mt-5 rounded-top shadow-sm">
      <small>
        &copy; {year} Concesionaria de Motos Montoya. Todos los derechos reservados.
      </small>
    </footer>
  )
}

function MotoCard({ moto, onSelect, isSelected }) {
  const cardClasses = `card h-100 text-center shadow-sm ${isSelected ? 'border-primary border-3' : ''}`

  return (
    <div className="col-md-4 mb-4">
      <div className={cardClasses} style={{ cursor: 'pointer' }} onClick={() => onSelect(moto)}>
        <img src={moto.image} className="card-img-top p-3" alt={moto.name} style={{ height: '200px', objectFit: 'contain' }} />
        <div className="card-body">
          <h5 className="card-title">{moto.name}</h5>
          <p className="card-text">{moto.description}</p>
        </div>
        <div className="card-footer">
          <button className="btn btn-primary w-100" onClick={() => onSelect(moto)}>
            {isSelected ? '¡Seleccionada!' : 'Seleccionar'}
          </button>
        </div>
      </div>
    </div>
  )
}

function MotoCarousel({ motos, onSelect, selectedMoto }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 3) % motos.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [motos.length])

  const endIndex = currentIndex + 3
  const currentMotos = motos.slice(currentIndex, endIndex)
  if (endIndex > motos.length) {
    currentMotos.push(...motos.slice(0, endIndex % motos.length))
  }

  return (
    <section className="mb-5">
      <h2 className="text-center mb-4">Nuestro Catálogo</h2>
      <div className="row">
        {currentMotos.map((moto) => (
          <MotoCard key={moto.id} moto={moto} onSelect={onSelect} isSelected={selectedMoto?.id === moto.id} />
        ))}
      </div>
    </section>
  )
}

function PurchaseForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [selectedMoto, setSelectedMoto] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleMotoSelect = (moto) => {
    setSelectedMoto(moto)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !selectedMoto) {
      alert('Por favor, ingresa tu nombre y selecciona una moto.')
      return
    }
    setIsSubmitted(true)
    onSubmit({ name, selectedMoto })
  }

  if (isSubmitted) {
    return (
      <div className="alert alert-success text-center p-4 shadow">
        <h4 className="alert-heading">¡Gracias por tu compra, {name}!</h4>
        <p>
          Tu solicitud para la <strong>{selectedMoto.name}</strong> ha sido enviada con éxito.
        </p>
        <p className="mb-0">Nos pondremos en contacto contigo pronto.</p>
      </div>
    )
  }

  return (
    <section className="p-4 bg-light rounded shadow">
      <h2 className="text-center mb-4">Completa tu Compra</h2>
      <MotoCarousel motos={MOTO_DATA} onSelect={handleMotoSelect} selectedMoto={selectedMoto} />
      <form onSubmit={handleSubmit}>
        <div className="row align-items-end">
          <div className="col-md-5 mb-3">
            <label htmlFor="name" className="form-label">
              <strong>Tu Nombre:</strong>
            </label>
            <input
              type="text"
              id="name"
              className="form-control form-control-lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Pedro Picapiedra"
              required
            />
          </div>
          <div className="col-md-5 mb-3">
            <label className="form-label">
              <strong>Moto Seleccionada:</strong>
            </label>
            <input type="text" className="form-control form-control-lg" value={selectedMoto ? selectedMoto.name : 'Ninguna'} readOnly disabled />
          </div>
          <div className="col-md-2 mb-3 d-grid">
            <button type="submit" className="btn btn-success btn-lg">
              Enviar
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}

function App() {
  const handlePurchase = (data) => {
    console.log('Datos de la compra:', data)
  }

  return (
    <div className="container mt-3">
      <Header title="Concesionaria de Motos Montoya" />
      <main>
        <PurchaseForm onSubmit={handlePurchase} />
      </main>
      <Footer year={new Date().getFullYear()} />
      <PWABadge />
    </div>
  )
}

export default App
