'use client'

import { useState, useRef, useEffect } from 'react'
import { CandidatoHeader } from '@/components/candidato/sidebar'
import { mockCompanies, mockMatches, mockMessages, mockJobs, Company, Match, Message, Job } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Send, Search, Phone, Video, MoreVertical, ArrowLeft, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Conversation {
  match: Match
  company: Company
  job?: Job
  messages: Message[]
  lastMessage?: Message
  unreadCount: number
}

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const matchedMatches = mockMatches.filter(m => m.status === 'matched')
    return matchedMatches.map(match => {
      const company = mockCompanies.find(c => c.id === match.companyId)!
      const job = mockJobs.find(j => j.id === match.jobId)
      const messages = mockMessages.filter(m => m.matchId === match.id)
      return {
        match,
        company,
        job,
        messages,
        lastMessage: messages[messages.length - 1],
        unreadCount: messages.filter(m => !m.read && m.senderType === 'company').length
      }
    })
  })

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations[0] || null
  )
  const [newMessage, setNewMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showMobileChat, setShowMobileChat] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation?.messages])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: `msg_${Date.now()}`,
      matchId: selectedConversation.match.id,
      senderId: 'c1', // candidate id
      senderType: 'candidate',
      content: newMessage.trim(),
      createdAt: new Date(),
      read: false
    }

    setConversations(prev => prev.map(conv => {
      if (conv.match.id === selectedConversation.match.id) {
        return {
          ...conv,
          messages: [...conv.messages, message],
          lastMessage: message
        }
      }
      return conv
    }))

    setSelectedConversation(prev => prev ? {
      ...prev,
      messages: [...prev.messages, message],
      lastMessage: message
    } : null)

    setNewMessage('')
  }

  const filteredConversations = conversations.filter(conv =>
    conv.company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.job?.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSelectConversation = (conv: Conversation) => {
    setSelectedConversation(conv)
    setShowMobileChat(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <CandidatoHeader title="Mensagens" />
      
      <main className="h-[calc(100vh-4rem)]">
        <div className="h-full flex">
          {/* Conversations list */}
          <div className={cn(
            "w-full md:w-80 lg:w-96 border-r border-border flex flex-col",
            showMobileChat && "hidden md:flex"
          )}>
            {/* Search */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar conversas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Conversations */}
            <ScrollArea className="flex-1">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-muted-foreground">Nenhuma conversa encontrada</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {filteredConversations.map((conv) => (
                    <button
                      key={conv.match.id}
                      onClick={() => handleSelectConversation(conv)}
                      className={cn(
                        "w-full p-4 text-left hover:bg-secondary/50 transition-colors",
                        selectedConversation?.match.id === conv.match.id && "bg-secondary"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative">
                          <Avatar>
                            <AvatarImage src={conv.company.logo} />
                            <AvatarFallback><Building2 className="h-4 w-4" /></AvatarFallback>
                          </Avatar>
                          {conv.unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-foreground truncate">{conv.company.name}</h4>
                            {conv.lastMessage && (
                              <span className="text-xs text-muted-foreground">
                                {formatTime(conv.lastMessage.createdAt)}
                              </span>
                            )}
                          </div>
                          {conv.job && (
                            <p className="text-xs text-primary truncate">{conv.job.title}</p>
                          )}
                          <p className="text-sm text-muted-foreground truncate">
                            {conv.lastMessage?.senderType === 'candidate' && 'Voce: '}
                            {conv.lastMessage?.content || 'Nenhuma mensagem ainda'}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Chat area */}
          <div className={cn(
            "flex-1 flex flex-col",
            !showMobileChat && "hidden md:flex"
          )}>
            {selectedConversation ? (
              <>
                {/* Chat header */}
                <div className="h-16 border-b border-border px-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={() => setShowMobileChat(false)}
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Avatar>
                      <AvatarImage src={selectedConversation.company.logo} />
                      <AvatarFallback><Building2 className="h-4 w-4" /></AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium text-foreground">{selectedConversation.company.name}</h3>
                      {selectedConversation.job && (
                        <p className="text-sm text-muted-foreground">{selectedConversation.job.title}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Phone className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Video className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4 max-w-3xl mx-auto">
                    {/* Match banner */}
                    <div className="text-center py-4">
                      <Badge variant="secondary" className="mb-2">
                        Voces fizeram match em {selectedConversation.match.matchedAt?.toLocaleDateString('pt-BR')}
                      </Badge>
                      <p className="text-sm text-muted-foreground">
                        Comece uma conversa com {selectedConversation.company.name}
                      </p>
                    </div>

                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex",
                          message.senderType === 'candidate' ? "justify-end" : "justify-start"
                        )}
                      >
                        <div
                          className={cn(
                            "max-w-[80%] rounded-2xl px-4 py-2",
                            message.senderType === 'candidate'
                              ? "bg-primary text-primary-foreground rounded-br-none"
                              : "bg-secondary text-secondary-foreground rounded-bl-none"
                          )}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={cn(
                            "text-xs mt-1",
                            message.senderType === 'candidate'
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          )}>
                            {formatTime(message.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Message input */}
                <div className="border-t border-border p-4">
                  <div className="flex items-center gap-2 max-w-3xl mx-auto">
                    <Input
                      placeholder="Digite sua mensagem..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Suas mensagens</h3>
                  <p className="text-muted-foreground">Selecione uma conversa para comecar</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

function formatTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  } else if (days === 1) {
    return 'Ontem'
  } else if (days < 7) {
    return date.toLocaleDateString('pt-BR', { weekday: 'short' })
  } else {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  }
}
