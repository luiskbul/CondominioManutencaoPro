import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import RequestList from './components/RequestList'
import NewRequest from './components/NewRequest'
import RequestDetails from './components/RequestDetails'
import './App.css'

function App() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      title: "Vazamento na Cozinha",
      description: "Torneira da cozinha está vazando constantemente",
      location: "Apartamento 301",
      category: "Hidráulica",
      priority: "Alta",
      status: "Aberto",
      createdAt: new Date('2024-01-15'),
      requestedBy: "Maria Silva",
      contact: "(11) 99999-9999",
      photos: [],
      history: [
        {
          id: 1,
          previousStatus: "",
          newStatus: "Aberto",
          comment: "Solicitação criada",
          date: new Date('2024-01-15'),
          user: "Maria Silva"
        }
      ]
    },
    {
      id: 2,
      title: "Lâmpada Queimada no Corredor",
      description: "Lâmpada do corredor do 5º andar está queimada",
      location: "Corredor 5º Andar",
      category: "Elétrica",
      priority: "Média",
      status: "Em Andamento",
      createdAt: new Date('2024-01-14'),
      requestedBy: "João Santos",
      contact: "(11) 88888-8888",
      photos: [],
      history: [
        {
          id: 1,
          previousStatus: "",
          newStatus: "Aberto",
          comment: "Solicitação criada",
          date: new Date('2024-01-14'),
          user: "João Santos"
        },
        {
          id: 2,
          previousStatus: "Aberto",
          newStatus: "Em Andamento",
          comment: "Técnico designado para resolver",
          date: new Date('2024-01-15'),
          user: "Síndico"
        }
      ]
    },
    {
      id: 3,
      title: "Portão da Garagem com Defeito",
      description: "Portão automático não está abrindo corretamente",
      location: "Garagem",
      category: "Mecânica",
      priority: "Alta",
      status: "Concluído",
      createdAt: new Date('2024-01-10'),
      requestedBy: "Ana Costa",
      contact: "(11) 77777-7777",
      photos: [],
      history: [
        {
          id: 1,
          previousStatus: "",
          newStatus: "Aberto",
          comment: "Solicitação criada",
          date: new Date('2024-01-10'),
          user: "Ana Costa"
        },
        {
          id: 2,
          previousStatus: "Aberto",
          newStatus: "Em Andamento",
          comment: "Técnico especializado chamado",
          date: new Date('2024-01-11'),
          user: "Síndico"
        },
        {
          id: 3,
          previousStatus: "Em Andamento",
          newStatus: "Concluído",
          comment: "Motor do portão substituído",
          date: new Date('2024-01-13'),
          user: "Técnico"
        }
      ]
    }
  ])

  const addRequest = (newRequest) => {
    const request = {
      ...newRequest,
      id: requests.length + 1,
      status: "Aberto",
      createdAt: new Date(),
      photos: [],
      history: [
        {
          id: 1,
          previousStatus: "",
          newStatus: "Aberto",
          comment: "Solicitação criada",
          date: new Date(),
          user: newRequest.requestedBy
        }
      ]
    }
    setRequests([...requests, request])
  }

  const updateRequestStatus = (requestId, newStatus, comment) => {
    setRequests(requests.map(request => {
      if (request.id === requestId) {
        const historyEntry = {
          id: request.history.length + 1,
          previousStatus: request.status,
          newStatus: newStatus,
          comment: comment || `Status alterado para ${newStatus}`,
          date: new Date(),
          user: "Síndico"
        }
        return {
          ...request,
          status: newStatus,
          history: [...request.history, historyEntry]
        }
      }
      return request
    }))
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/" 
            element={<Dashboard requests={requests} />} 
          />
          <Route 
            path="/requests" 
            element={<RequestList requests={requests} />} 
          />
          <Route 
            path="/new-request" 
            element={<NewRequest onAddRequest={addRequest} />} 
          />
          <Route 
            path="/request/:id" 
            element={
              <RequestDetails 
                requests={requests} 
                onUpdateStatus={updateRequestStatus} 
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App

