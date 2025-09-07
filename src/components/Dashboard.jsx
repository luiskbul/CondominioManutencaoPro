import { Link } from 'react-router-dom'
import { Plus, Wrench, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Dashboard = ({ requests }) => {
  const openRequests = requests.filter(r => r.status === 'Aberto').length
  const inProgressRequests = requests.filter(r => r.status === 'Em Andamento').length
  const completedToday = requests.filter(r => 
    r.status === 'Concluído' && 
    new Date(r.history[r.history.length - 1].date).toDateString() === new Date().toDateString()
  ).length

  const urgentRequests = requests.filter(r => 
    r.priority === 'Alta' && r.status !== 'Concluído'
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aberto': return 'bg-red-100 text-red-800'
      case 'Em Andamento': return 'bg-blue-100 text-blue-800'
      case 'Concluído': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'text-red-600'
      case 'Média': return 'text-yellow-600'
      case 'Baixa': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Button variant="ghost" size="icon">
          <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="text-center">
          <CardContent className="p-4">
            <Wrench className="w-6 h-6 mx-auto mb-2 text-red-600" />
            <div className="text-2xl font-bold text-gray-900">{openRequests}</div>
            <div className="text-xs text-gray-600">Abertas</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-gray-900">{inProgressRequests}</div>
            <div className="text-xs text-gray-600">Em Andamento</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="p-4">
            <CheckCircle className="w-6 h-6 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-gray-900">{completedToday}</div>
            <div className="text-xs text-gray-600">Hoje</div>
          </CardContent>
        </Card>
      </div>

      {/* Urgent Requests */}
      {urgentRequests.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Solicitações Urgentes</h2>
          </div>
          
          <div className="space-y-3">
            {urgentRequests.slice(0, 3).map(request => (
              <Link key={request.id} to={`/request/${request.id}`}>
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900 text-sm">{request.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{request.location}</p>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs font-medium ${getPriorityColor(request.priority)}`}>
                        {request.priority} Prioridade
                      </span>
                      <span className="text-xs text-gray-500">
                        {request.createdAt.toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Recent Requests */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Solicitações Recentes</h2>
        <div className="space-y-3">
          {requests.slice(0, 3).map(request => (
            <Link key={request.id} to={`/request/${request.id}`}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 text-sm">{request.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{request.location}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{request.requestedBy}</span>
                    <span className="text-xs text-gray-500">
                      {request.createdAt.toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <Link to="/new-request">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nova Solicitação
          </Button>
        </Link>
        
        <Link to="/requests">
          <Button variant="outline" className="w-full">
            Ver Todas as Solicitações
          </Button>
        </Link>
      </div>

      {/* Floating Action Button */}
      <Link to="/new-request">
        <Button 
          size="icon" 
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </Link>
    </div>
  )
}

export default Dashboard

