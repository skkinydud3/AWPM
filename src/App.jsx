import React, { useState, useEffect } from 'react'
import PWABadge from './PWABadge.jsx'
import './App.css'

const ANIMALES_DATA = [
  {
    id: 1,
    name: 'camaleon',
    image:
      'https://www.adiosmascota.es/wp-content/uploads/2022/06/colorful-chameleon-panther-on-branch-with-blurred-background-close-up.jpg',
    description: 'reptil fascinante de la familia Chamaeleonidae, conocido por su habilidad para cambiar de color y por características físicas únicas que lo adaptan perfectamente a su vida arborícola.',
  },
  {
    id: 2,
    name: 'Doberman Pischner',
    image:
      'https://i.blogs.es/eec03c/anna-kozakova-x1tdpofdt1c-unsplash/450_1000.jpeg',
    description: ' perro de origen alemán, conocido por ser una raza inteligente, leal y valiente',
  },
  {
    id: 3,
    name: 'Serpiente azul',
    image:
      'https://cuidateplus.marca.com/sites/default/files/styles/ratio_43/public/cms/serpiente-azul.jpg.webp?itok=jtGj3joI',
    description: 'reptil carnívoro, de cuerpo alargado, cilíndrico y sin extremidades',
  },
  {
    id: 4,
    name: 'Conejo',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Oryctolagus_cuniculus_Tasmania_2.jpg',
    description: 'pequeño mamífero herbívoro de la familia Leporidae, conocido por sus largas orejas y su gran capacidad de reproducción',
  },
  {
    id: 5,
    name: 'Gato',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/250px-Cat_November_2010-1a.jpg',
    description: 'pequeño mamífero carnívoro de la familia de los félidos. Estos animales, que conviven con los humanos desde hace miles de años, son depredadores naturales con habilidades de caza muy desarrolladas',
  },
  {
    id: 6,
    name: 'Capibara',
    image: 'https://www.zooplus.es/magazine/wp-content/uploads/2024/02/Capibara-1.webp',
    description: 'roedor más grande del mundo y habita en las zonas de llanos y pantanos de Sudamérica, especialmente en la cuenca del Amazonas.',
  },
]

function Header({ title }) {
  return (
    <header className="bg-green text-dark p-4 mb-4 text-center rounded-bottom shadow">
      <h1 className="display-4">{title}</h1>
      <p className="lead">Elige tu próxima mascota o mejor amigo</p>
    </header>
  )
}

function Footer({ year }) {
  return (
    <footer className="bg-dark text-white text-center p-3 mt-5 rounded-top shadow-sm">
      <small>
        &copy; {year} Tienda de animales Montoya. Todos los derechos reservados.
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
    }, 6000)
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
  const [adress, setAdress] = useState('')
  const [selectedMoto, setSelectedMoto] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleMotoSelect = (moto) => {
    setSelectedMoto(moto)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !selectedMoto) {
      alert('Por favor, ingresa tu nombre y selecciona un animal.')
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
          Tu solicitud para la/el <strong>{selectedMoto.name}</strong> ha sido enviada con éxito.
        </p>
        <p>
          y será enviada a <strong>{adress}</strong> en los proximos dias.
        </p>
        <p className="mb-0">Nos pondremos en contacto contigo pronto.</p>
      </div>
    )
  }

  return (
    <section className="p-4 bg-light rounded shadow">
      <h2 className="text-center mb-4">Completa tu Compra</h2>
      <MotoCarousel motos={ANIMALES_DATA} onSelect={handleMotoSelect} selectedMoto={selectedMoto} />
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
              <strong>Animal Seleccionado:</strong>
            </label>
            <input type="text" className="form-control form-control-lg" value={selectedMoto ? selectedMoto.name : 'Ninguna'} readOnly disabled />
          </div>
          <div className="col-md-5 mb-3">
            <label htmlFor="name" className="form-label">
              <strong>Tu Direccion:</strong>
            </label>
            <input
              type="text"
              id="adress"
              className="form-control form-control-lg"
              value={adress}
              onChange={(e) => setAdress(e.target.value)}
              placeholder="Ej. Calle falsa"
              required
            />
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
      <Header title="Tienda de animales Montoya" />
      <main>
        <PurchaseForm onSubmit={handlePurchase} />
      </main>
      <Footer year={new Date().getFullYear()} />
      <PWABadge />
    </div>
  )
}

export default App
