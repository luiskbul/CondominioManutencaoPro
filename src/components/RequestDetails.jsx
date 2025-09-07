import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, User, Phone, Calendar, MessageCircle, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const RequestDetails = ({ requests, onUpdateStatus }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const request = requests.find(r => r.id === parseInt(id))
  
  const [newStatus, setNewStatus] = useState('')
  const [comment, setComment] = useState('')
  const [showStatusUpdate, setShowStatusUpdate] = useState(false)

  if (!request) {
    return (
      <div className="p-4 max-w-md mx-auto">
        <div className="text-center py-8">
          <p className="text-gray-500">Solicitação não encontrada</p>
          <Link to="/">
            <Button className="mt-4">Voltar ao Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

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

  const handleStatusUpdate = () => {
    if (newStatus && newStatus !== request.status) {
      onUpdateStatus(request.id, newStatus, comment)
      setShowStatusUpdate(false)
      setNewStatus('')
      setComment('')
    }
  }

  const availableStatuses = ['Aberto', 'Em Andamento', 'Aguardando Peças', 'Concluído', 'Cancelado']
    .filter(status => status !== request.status)

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link to="/requests">
          <Button variant="ghost" size="icon" className="mr-3">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-gray-900">Solicitação #{request.id}</h1>
          <p className="text-sm text-gray-600">{request.title}</p>
        </div>
      </div>

      {/* Request Information */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center">
              <span className="text-xl mr-2">{getCategoryIcon(request.category)}</span>
              {request.title}
            </CardTitle>
            <Badge className={getStatusColor(request.status)}>
              {request.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Descrição</h4>
            <p className="text-gray-700 text-sm">{request.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Localização</p>
                <p className="text-sm font-medium">{request.location}</p>
              </div>
            </div>
            
            <div>
              <p className="text-xs text-gray-500">Categoria</p>
              <p className="text-sm font-medium">{request.category}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">Prioridade</p>
              <p className={`text-sm font-medium ${getPriorityColor(request.priority)}`}>
                {request.priority}
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Criado em</p>
                <p className="text-sm font-medium">
                  {request.createdAt.toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Solicitante</p>
                <p className="text-sm font-medium">{request.requestedBy}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Contato</p>
                <p className="text-sm font-medium">{request.contact}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Timeline */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Histórico de Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {request.history.map((entry, index) => (
              <div key={entry.id} className="flex items-start space-x-3">
                <div className={`w-3 h-3 rounded-full mt-1 ${
                  index === request.history.length - 1 ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {entry.newStatus}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.date.toLocaleDateString('pt-BR')} {entry.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {entry.comment && (
                    <p className="text-xs text-gray-600 mt-1">{entry.comment}</p>
                  )}
                  <p className="text-xs text-gray-500">por {entry.user}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Photos */}
      {request.photos && request.photos.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Camera className="w-5 h-5 mr-2" />
              Fotos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {request.photos.map((photo, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                  <Camera className="w-8 h-8 text-gray-400" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Status Update Section */}
      {request.status !== 'Concluído' && request.status !== 'Cancelado' && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Atualizar Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!showStatusUpdate ? (
              <Button 
                onClick={() => setShowStatusUpdate(true)}
                className="w-full"
                variant="outline"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Atualizar Status
              </Button>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Novo Status
                  </label>
                  <Select value={newStatus} onValueChange={setNewStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o novo status" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableStatuses.map(status => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Comentário (opcional)
                  </label>
                  <Textarea
                    placeholder="Adicione um comentário sobre a atualização..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex space-x-2">
                  <Button 
                    onClick={handleStatusUpdate}
                    disabled={!newStatus}
                    className="flex-1"
                  >
                    Atualizar
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setShowStatusUpdate(false)
                      setNewStatus('')
                      setComment('')
                    }}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="space-y-3 pb-6">
        <Link to="/requests">
          <Button variant="outline" className="w-full">
            Ver Todas as Solicitações
          </Button>
        </Link>
        
        <Link to="/">
          <Button variant="outline" className="w-full">
            Voltar ao Dashboard
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default RequestDetails

