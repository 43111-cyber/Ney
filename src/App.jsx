import { useState } from 'react'
import './App.css'

export default function App() {
  return (
    <>
      <main className="app">
        <section className="container">
          <section className="hero-card">
            <p className="tag">Modern UI</p>
            <h1>Bem-vindo</h1>
            <p className="subtitle">
              Estilo e criatividade inspirados em Neymar Jr.
            </p>
            <button className="botao-principal">Entrar no Jogo</button>
          </section>

          <section className="grid">
            <section className="info-card">
              <h2>Rápido</h2>
              <p>Velocidade dentro e fora de campo.</p>
            </section>

            <section className="info-card">
              <h2>Estilo</h2>
              <p>Ousadia, atitude e presença marcante.</p>
            </section>

            <section className="info-card">
              <h2>Elite</h2>
              <p>Sempre no mais alto nível do futebol.</p>
            </section>
          </section>
        </section>
      </main>
    </>
  )
}