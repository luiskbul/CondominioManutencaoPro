import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search, Filter, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const RequestList = ({ requests }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [categoryFilter, setCategoryFilter] = useState('Todas')

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'Todos' || request.status === statusFilter
    const matchesCategory = categoryFilter === 'Todas' || request.category === categoryFilter
    
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aberto': return 'bg-red-100 text-red-800 border-red-200'
      case 'Em Andamento': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Concluído': return 'bg-green-100 text-green-800 border-green-200'
      case 'Cancelado': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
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

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Hidráulica': return '🔧'
      case 'Elétrica': return '⚡'
      case 'Limpeza': return '🧹'
      case 'Mecânica': return '⚙️'
      case 'Pintura': return '🎨'
      default: return '🔨'
    }
  }

  const statuses = ['Todos', 'Aberto', 'Em Andamento', 'Concluído', 'Cancelado']
  const categories = ['Todas', 'Hidráulica', 'Elétrica', 'Limpeza', 'Mecânica', 'Pintura']

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link to="/">
          <Button variant="ghost" size="icon" className="mr-3">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Solicitações</h1>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar solicitações..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="flex space-x-2 mb-4 overflow-x-auto">
        <div className="flex space-x-2 min-w-max">
          {statuses.map(status => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="whitespace-nowrap"
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex space-x-2 mb-6 overflow-x-auto">
        <div className="flex space-x-2 min-w-max">
          {categories.map(category => (
            <Button
              key={category}
              variant={categoryFilter === category ? "default" : "outline"}
              size="sm"
              onClick={() => setCategoryFilter(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          {filteredRequests.length} solicitação(ões) encontrada(s)
        </p>
      </div>

      {/* Request List */}
      <div className="space-y-3 mb-20">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Nenhuma solicitação encontrada</p>
          </div>
        ) : (
          filteredRequests.map(request => (
            <Link key={request.id} to={`/request/${request.id}`}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getCategoryIcon(request.category)}</span>
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm">{request.title}</h3>
                        <p className="text-xs text-gray-600">{request.location}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                    {request.description}
                  </p>
                  
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3">
                      <span className={`font-medium ${getPriorityColor(request.priority)}`}>
                        {request.priority}
                      </span>
                      <span className="text-gray-500">{request.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-gray-500">{request.requestedBy}</div>
                      <div className="text-gray-400">
                        {request.createdAt.toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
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

export default RequestList

